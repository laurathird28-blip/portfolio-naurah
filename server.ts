import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildAssistantSystemInstruction } from './src/utils/portfolio.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface AssistantHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface AssistantRequestBody {
  message?: string;
  history?: AssistantHistoryItem[];
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const body = (req.body || {}) as AssistantRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({
        error: 'Pertanyaan tidak boleh kosong.',
      });
      return;
    }

    if (message.length > 1000) {
      res.status(400).json({
        error: 'Pertanyaan terlalu panjang (maksimal 1000 karakter).',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY belum dikonfigurasi pada Secrets panel. Tambahkan GEMINI_API_KEY untuk mengaktifkan Asisten AI Portofolio.',
      });
      return;
    }

    const historyItems = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .filter(
            (item): item is AssistantHistoryItem =>
              Boolean(item) &&
              (item.role === 'user' || item.role === 'assistant') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
      : [];

    const conversationContext =
      historyItems.length > 0
        ? `Riwayat percakapan sebelumnya:\n${historyItems
            .map((item) => `${item.role === 'user' ? 'Pengunjung' : 'Asisten'}: ${item.text.trim()}`)
            .join('\n')}\n\nPertanyaan terbaru:\n${message}`
        : message;

    try {
      const systemInstruction = buildAssistantSystemInstruction();
      let response;
      const maxAttempts = 3;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: conversationContext,
            config: {
              systemInstruction,
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          });
          break;
        } catch (innerErr: unknown) {
          const innerMsg = innerErr instanceof Error ? innerErr.message : '';
          const isTransient503 = innerMsg.includes('503') || innerMsg.includes('UNAVAILABLE');
          if (!isTransient503 || attempt === maxAttempts) {
            throw innerErr;
          }
          await new Promise((resolve) => setTimeout(resolve, 750 * attempt));
        }
      }

      const reply = response?.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Asisten AI tidak mengembalikan jawaban. Silakan coba kembali.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const errMessage = err instanceof Error ? err.message : 'Terjadi kesalahan pada layanan Gemini API.';
      const status =
        errMessage.includes('API_KEY_INVALID') || errMessage.includes('400')
          ? 400
          : errMessage.includes('PERMISSION_DENIED') || errMessage.includes('403')
            ? 403
            : errMessage.includes('RESOURCE_EXHAUSTED') || errMessage.includes('429')
              ? 429
              : errMessage.includes('503') || errMessage.includes('UNAVAILABLE')
                ? 503
                : 500;

      res.status(status).json({
        error:
          status === 400 || status === 403
            ? 'Kunci GEMINI_API_KEY tidak valid atau belum memiliki izin. Periksa panel Settings > Secrets.'
            : status === 429
              ? 'Batas kuota Gemini API sementara tercapai. Silakan coba beberapa saat lagi.'
              : status === 503
                ? 'Layanan Asisten AI sedang mengalami lonjakan permintaan sementara. Silakan coba beberapa detik lagi.'
                : 'Gagal terhubung ke layanan Asisten AI. Silakan coba lagi.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
