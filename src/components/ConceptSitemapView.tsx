import { ArrowUpRight, CheckCircle2, Palette, ShieldCheck } from 'lucide-react';
import {
  PERSONAL_BRANDING_BLUEPRINT,
  PROFILE,
  SITEMAP_NODES,
  type PageId,
} from '../data/portfolioData';

interface ConceptSitemapViewProps {
  onNavigate: (page: PageId) => void;
}

export function ConceptSitemapView({ onNavigate }: ConceptSitemapViewProps) {
  return (
    <section className="relative w-full bg-graph-paper text-[#5E442E]">
      <div className="relative mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-xs font-bold text-[#7C5E44]">Rancangan Utama Portofolio</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#5E442E] sm:text-5xl text-balance">
            Konsep, Personal Branding, Sitemap &amp; Rancangan Konten
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5E442E]/85">
            Dokumentasi strategis penyusunan website portofolio {PROFILE.fullName} untuk tujuan{' '}
            <strong className="text-[#5E442E]">{PROFILE.goal}</strong> dengan pendekatan{' '}
            <strong className="text-[#5E442E]">{PROFILE.styleDirection}</strong>.
          </p>
        </div>

        {/* Personal Branding Positioning */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border-2 border-[#3E2C1D] bg-[#5E442E] p-6 text-[#FFF8E2] shadow-sm sm:p-8 lg:col-span-7">
            <p className="font-mono text-xs text-[#FFEFB9]">01. Posisi Personal Branding</p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-snug text-[#FFF8E2]">
              &ldquo;{PERSONAL_BRANDING_BLUEPRINT.positioningStatement}&rdquo;
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FFF8E2]/85">
              Identitas nama lengkap <strong className="text-[#FFEFB9]">{PROFILE.fullName}</strong>{' '}
              diperkuat dengan sapaan akrab ({PROFILE.nicknames.join(', ')}) agar terasa profesional
              bagi rekruter namun tetap dekat dan berkarakter kreatif.
            </p>

            <div className="mt-6 space-y-3 border-t border-[#FFF8E2]/20 pt-5">
              {PERSONAL_BRANDING_BLUEPRINT.voiceAttributes.map((attr) => (
                <div key={attr.label} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#BCD1DE]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#FFEFB9]">{attr.label}</p>
                    <p className="text-xs leading-relaxed text-[#FFF8E2]/85">{attr.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color & Style Architecture */}
          <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#5E442E]">
              <Palette className="h-4 w-4 text-[#5E442E]" aria-hidden="true" />
              <span>02. Konsep Visual &amp; Palet Warna</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#5E442E]/85">
              Menggunakan palet Vanilla Cream, Buttercream, Powder Blue, dan Walnut Brown dalam gaya
              editorial scrapbook yang hangat namun rapi.
            </p>

            <div className="mt-5 space-y-4">
              {PERSONAL_BRANDING_BLUEPRINT.colorSystem.map((swatch) => {
                const primaryHex = swatch.hex.split(' ')[0];
                return (
                  <div
                    key={swatch.name}
                    className="flex items-start gap-3 border-b border-[#5E442E]/15 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-lg border-2 border-[#5E442E]"
                      style={{ backgroundColor: primaryHex }}
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-[#5E442E]">{swatch.name}</p>
                        <span className="font-mono text-xs text-[#7C5E44]">{swatch.hex}</span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#5E442E]/85">
                        {swatch.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Sitemap */}
        <div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold text-[#7C5E44]">03. Sitemap Interaktif</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#5E442E]">
                Struktur Halaman &amp; Rancangan Konten
              </h2>
            </div>
            <p className="text-xs text-[#7C5E44]">
              Klik kartu halaman di bawah ini untuk berpindah langsung dengan transisi halaman.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SITEMAP_NODES.map((node, idx) => (
              <button
                key={node.id}
                type="button"
                onClick={() => onNavigate(node.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-[#5E442E] p-6 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E] ${
                  idx % 3 === 1 ? 'bg-[#FFEFB9]' : idx % 3 === 2 ? 'bg-[#BCD1DE]/55' : 'bg-[#FFF8E2]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#5E442E] tabular-nums">
                      {node.order} · {node.slug}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#7C5E44] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5E442E]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#5E442E]">
                    {node.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E442E]/85">{node.purpose}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#5E442E]/15 pt-3">
                    {node.sections.map((sectionItem) => (
                      <li key={sectionItem} className="text-xs text-[#5E442E]/90">
                        · {sectionItem}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Transparency / Grounding Rule */}
        <div className="flex items-start gap-3 rounded-2xl border-2 border-[#5E442E] bg-[#BCD1DE] p-6 shadow-xs">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3E2C1D]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#3E2C1D]">
              Prinsip Integritas Data Brief
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#3E2C1D]">
              Seluruh konten teks, daftar proyek, pengalaman pengabdian maupun organisasi, serta
              respon Asisten AI Portofolio hanya menampilkan fakta resmi dari brief Naurah Salwaa.
              Bagian <strong className="text-[#3E2C1D]">Prestasi</strong> ({PROFILE.achievementsNote}
              ) dan <strong className="text-[#3E2C1D]">Dokumentasi</strong> (
              {PROFILE.documentationStatus}) ditampilkan secara jujur tanpa tambahan klaim fiktif.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
