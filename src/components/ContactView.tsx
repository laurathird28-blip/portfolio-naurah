import { useState } from 'react';
import { AtSign, Bot, Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactViewProps {
  onOpenCv: () => void;
  onOpenAssistant: () => void;
}

export function ContactView({ onOpenCv, onOpenAssistant }: ContactViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [draftReadyMessage, setDraftReadyMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormError('Mohon isi nama pengirim dan pesan Anda terlebih dahulu.');
      setDraftReadyMessage(null);
      return;
    }

    setFormError(null);
    const subject = encodeURIComponent(
      `Peluang Magang/Kerja — ${senderName.trim()}${company.trim() ? ` (${company.trim()})` : ''}`
    );
    const body = encodeURIComponent(
      `Halo ${PROFILE.fullName},\n\nPerkenalkan saya ${senderName.trim()}${
        company.trim() ? ` dari ${company.trim()}` : ''
      }.\n\n${message.trim()}\n\nSalam hangat,\n${senderName.trim()}`
    );

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftReadyMessage(mailtoUrl);
  };

  return (
    <section className="relative w-full bg-graph-paper text-[#5E442E]">
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-xs font-bold text-[#7C5E44]">Hubungi Saya</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#5E442E] sm:text-5xl text-balance">
            Terbuka untuk Peluang Magang &amp; Pekerjaan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E442E]/85">
            Silakan hubungi langsung melalui email atau media sosial untuk diskusi posisi Business
            &amp; Digital, Project Planning, Website Base AI, Motion Graphic, Public Speaking,
            Konten Vlog, Trend Transisi Video, maupun Flyer Base Canva.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border-2 border-[#3E2C1D] bg-[#5E442E] p-6 text-[#FFF8E2] shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#FFF8E2]">
                Informasi Kontak Langsung
              </h2>
              <p className="mt-1 text-xs text-[#FFEFB9]">
                {PROFILE.fullName} ({PROFILE.nicknames.join(' / ')})
              </p>

              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-mono text-xs text-[#BCD1DE]">Email</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#FFF8E2] hover:underline"
                    >
                      <Mail className="h-4 w-4 text-[#FFEFB9]" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Salin alamat email"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#FFF8E2]/30 px-2 py-1 text-xs text-[#FFEFB9] hover:bg-[#3E2C1D]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[#BCD1DE]" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs text-[#BCD1DE]">Sosial Media</dt>
                  <dd className="mt-1 flex items-center gap-2 font-semibold text-[#FFF8E2]">
                    <AtSign className="h-4 w-4 text-[#FFEFB9]" aria-hidden="true" />
                    <span>{PROFILE.socialHandle.replace('@', '')}</span>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs text-[#BCD1DE]">Domisili</dt>
                  <dd className="mt-1 flex items-center gap-2 text-[#FFF8E2]/90">
                    <MapPin className="h-4 w-4 text-[#FFEFB9]" aria-hidden="true" />
                    <span>{PROFILE.domicile}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#FFF8E2]/20 pt-5">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#3E2C1D] bg-[#FFEFB9] px-4 py-2 text-xs font-bold text-[#5E442E] hover:bg-[#FFF8E2]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh CV</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#FFF8E2]/30 px-4 py-2 text-xs font-semibold text-[#FFF8E2] hover:bg-[#3E2C1D]"
                >
                  <Bot className="h-3.5 w-3.5 text-[#BCD1DE]" aria-hidden="true" />
                  <span>Tanya Asisten AI</span>
                </button>
              </div>
            </div>
          </div>

          {/* Email Draft Composer */}
          <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#5E442E]">
              Siapkan Pesan untuk Rekruter &amp; Kolaborasi
            </h2>
            <p className="mt-1 text-sm text-[#7C5E44]">
              Susun draf pesan profesional dan buka langsung di aplikasi email Anda menuju{' '}
              <span className="font-semibold text-[#5E442E]">{PROFILE.email}</span>.
            </p>

            <form onSubmit={handleSubmitInquiry} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#5E442E]"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Contoh: Rina Putri"
                    className="mt-1.5 w-full rounded-lg border-2 border-[#5E442E]/40 bg-white px-3.5 py-2.5 text-sm text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-bold text-[#5E442E]"
                  >
                    Perusahaan / Instansi (Opsional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Contoh: PT Digital Nusantara"
                    className="mt-1.5 w-full rounded-lg border-2 border-[#5E442E]/40 bg-white px-3.5 py-2.5 text-sm text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#5E442E]"
                >
                  Pesan atau Detail Lowongan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan posisi magang/pekerjaan, jadwal wawancara, atau kebutuhan kolaborasi..."
                  className="mt-1.5 w-full rounded-lg border-2 border-[#5E442E]/40 bg-white px-3.5 py-2.5 text-sm text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-bold text-[#9F1239]">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border-2 border-[#3E2C1D] bg-[#5E442E] px-5 py-2.5 text-sm font-bold text-[#FFF8E2] transition-colors hover:bg-[#3E2C1D]"
                >
                  <Send className="h-4 w-4 text-[#FFEFB9]" aria-hidden="true" />
                  <span>Buat Draf Email</span>
                </button>

                {draftReadyMessage && (
                  <a
                    href={draftReadyMessage}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border-2 border-[#5E442E] bg-[#FFEFB9] px-4 py-2.5 text-sm font-bold text-[#5E442E] hover:bg-[#BCD1DE]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Aplikasi Email Sekarang</span>
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
