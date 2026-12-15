import { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, RotateCcw, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
}

const SUGGESTED_QUESTIONS = [
  'Apa keahlian dan tools utama yang dikuasai Naurah?',
  'Proyek apa saja yang pernah dikerjakan Naurah?',
  'Ceritakan pengalaman organisasi dan kepanitiaan Naurah.',
  'Bagaimana cara menghubungi Naurah untuk magang?',
];

export function AssistantPanel({
  isOpen,
  onClose,
  queuedPrompt,
  onClearQueuedPrompt,
}: AssistantPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Halo! Saya Asisten AI Portofolio ${PROFILE.fullName}. Tanyakan apa saja tentang proyek, pengalaman organisasi, keahlian, atau kontak untuk peluang magang dan pekerjaan.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, errorMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForServer = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setErrorMessage(
          data.error || 'Terjadi kendala saat memproses pertanyaan Anda. Silakan coba lagi.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch {
      setErrorMessage('Koneksi ke server Asisten AI gagal. Pastikan server berjalan dan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && queuedPrompt) {
      const promptToRun = queuedPrompt;
      onClearQueuedPrompt();
      void sendQuestion(promptToRun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedPrompt]);

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: `Halo! Saya Asisten AI Portofolio ${PROFILE.fullName}. Tanyakan apa saja tentang proyek, pengalaman organisasi, keahlian, atau kontak untuk peluang magang dan pekerjaan.`,
      },
    ]);
    setErrorMessage(null);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-panel-title"
      className="no-print fixed inset-0 z-50 flex items-end justify-end bg-[#3E2C1D]/55 p-0 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-[85vh] w-full flex-col overflow-hidden rounded-t-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-2xl sm:h-[620px] sm:max-w-md sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#3E2C1D] bg-[#5E442E] px-5 py-4 text-[#FFF8E2]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3E2C1D] bg-[#FFEFB9] text-[#5E442E]">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="assistant-panel-title" className="font-display text-base font-bold">
                Asisten AI Portofolio
              </h2>
              <p className="text-xs text-[#FFEFB9]">Berbasis data brief resmi Naurah Salwaa</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Mulai ulang percakapan"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#FFEFB9] hover:bg-[#3E2C1D]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Asisten AI"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#FFEFB9] hover:bg-[#3E2C1D]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-graph-paper p-4">
          {messages.map((msg) => {
            const segments = msg.text.split(/(\*\*[^*]+\*\*)/g);
            return (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'border border-[#3E2C1D] bg-[#5E442E] text-[#FFF8E2]'
                      : 'border-2 border-[#5E442E] bg-[#FFF8E2] text-[#5E442E]'
                  }`}
                >
                  {segments.map((part, idx) =>
                    part.startsWith('**') && part.endsWith('**') ? (
                      <strong key={idx} className="font-semibold">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#5E442E] bg-[#FFEFB9] px-4 py-2.5 text-xs text-[#5E442E]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#5E442E]" aria-hidden="true" />
                <span>Menyusun jawaban dari data portofolio...</span>
              </div>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border-2 border-[#9F1239]/40 bg-rose-50 p-3 text-xs leading-relaxed text-[#9F1239]"
            >
              {errorMessage}
            </div>
          )}

          {messages.length <= 1 && !isLoading && (
            <div className="pt-2">
              <p className="mb-2 text-xs font-bold text-[#7C5E44]">Pertanyaan Cepat</p>
              <div className="flex flex-col gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendQuestion(q)}
                    className="cursor-pointer rounded-xl border-2 border-[#5E442E]/40 bg-[#FFEFB9] px-3 py-2 text-left text-xs font-semibold text-[#5E442E] transition-colors hover:border-[#5E442E] hover:bg-[#BCD1DE]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="flex items-center gap-2 border-t-2 border-[#5E442E] bg-[#FFF8E2] p-3"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Tulis pertanyaan untuk Asisten AI Portofolio
          </label>
          <input
            id="assistant-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanya tentang proyek, skill, atau pengalaman..."
            disabled={isLoading}
            className="flex-1 rounded-lg border-2 border-[#5E442E]/40 bg-white px-3.5 py-2 text-sm text-[#5E442E] placeholder:text-[#7C5E44]/70 focus:border-[#5E442E] focus:outline-none disabled:bg-[#FFEFB9]/40"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Kirim pertanyaan"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#3E2C1D] bg-[#5E442E] text-[#FFEFB9] transition-colors hover:bg-[#3E2C1D] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
