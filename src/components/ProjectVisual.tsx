import { useState } from 'react';
import { BookOpenCheck, FileText, Frame, Layers, Sparkles } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectVisualProps {
  project: PortfolioProject;
  className?: string;
  fit?: 'cover' | 'contain';
}

const ACCENT_GRADIENTS: Record<PortfolioProject['accentColor'], string> = {
  cobalt: 'from-[#5E442E] via-[#4A3524] to-[#7C5E44]',
  coral: 'from-[#5E442E] via-[#6F5037] to-[#BCD1DE]',
  amber: 'from-[#5E442E] via-[#6C4E35] to-[#D1B579]',
  navy: 'from-[#3E2C1D] via-[#5E442E] to-[#7C5E44]',
};

export function ProjectVisual({
  project,
  className = '',
  fit = 'cover',
}: ProjectVisualProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.id === 'saisfi' && !project.imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5E442E] via-[#4A3524] to-[#7D6650] p-6 text-[#FFF8E2] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#BCD1DE]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-8 h-36 w-36 rounded-full bg-[#FFEFB9]/20 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-xs font-mono text-[#FFEFB9]">
          <span>BPC Ship 2026 · Ongoing</span>
          <FileText className="h-4 w-4 text-[#BCD1DE]" aria-hidden="true" />
        </div>

        <div className="relative my-auto py-4">
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#FFF8E2]/25 bg-[#FFF8E2]/10 px-3 py-1.5">
            <div className="h-3 w-3 rounded-full bg-[#BCD1DE]" />
            <div className="h-1.5 w-14 rounded-full bg-[#FFF8E2]/80" />
            <div className="h-1.5 w-8 rounded-full bg-[#FFEFB9]" />
          </div>
          <p className="font-display text-2xl font-semibold tracking-tight text-[#FFF8E2]">
            Saisfi Digital Invites
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#FFF8E2]/85">
            Modern digital invitation business concept I’m pitching &amp; building for the BPC
            Ship 2026 competition.
          </p>
        </div>

        <div className="relative flex items-center justify-between border-t border-[#FFF8E2]/20 pt-3 text-xs text-[#FFEFB9]">
          <span>Business Proposal</span>
          <span className="font-mono">03</span>
        </div>
      </div>
    );
  }

  if (project.id === 'journaling-event' && !project.imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFEFB9] via-[#FFF8E2] to-[#BCD1DE]/55 p-6 text-[#5E442E] ${className}`}
      >
        <div className="relative flex items-center justify-between text-xs font-mono text-[#5E442E]">
          <span>Rencana Next Project · Februari</span>
          <BookOpenCheck className="h-4 w-4 text-[#5E442E]" aria-hidden="true" />
        </div>

        <div className="relative my-auto py-4">
          <div className="mb-3 grid grid-cols-3 gap-2">
            <div className="h-1.5 rounded-full bg-[#5E442E]" />
            <div className="h-1.5 rounded-full bg-[#BCD1DE]" />
            <div className="h-1.5 rounded-full bg-[#5E442E]/40" />
          </div>
          <p className="font-display text-2xl font-semibold tracking-tight text-[#5E442E]">
            Event Journaling
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E442E]/85">
            Rencana acara kreatif journaling yang dijadwalkan pada bulan Februari.
          </p>
        </div>

        <div className="relative flex items-center justify-between border-t border-[#5E442E]/20 pt-3 text-xs text-[#5E442E]">
          <span>Event</span>
          <span className="font-mono">08</span>
        </div>
      </div>
    );
  }

  if (project.id === 'aplikasi-premium' && !project.imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5E442E] via-[#4E3724] to-[#7C5E44] p-6 text-[#FFF8E2] ${className}`}
      >
        <div className="relative flex items-center justify-between text-xs font-mono text-[#FFEFB9]">
          <span>Bisnis · Sedang Berjalan</span>
          <Sparkles className="h-4 w-4 text-[#BCD1DE]" aria-hidden="true" />
        </div>

        <div className="relative my-auto py-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg border border-[#FFF8E2]/30 bg-[#FFF8E2]/15" />
            <div className="h-7 w-7 rounded-lg border border-[#FFF8E2]/30 bg-[#BCD1DE]/70" />
            <div className="h-7 w-7 rounded-lg border border-[#FFF8E2]/30 bg-[#FFEFB9]/60" />
          </div>
          <p className="font-display text-2xl font-semibold tracking-tight text-[#FFF8E2]">
            Gracebuy Store (Bisnis Aplikasi Premium)
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#FFF8E2]/85">
            Layanan produk digital aplikasi premium yang sedang aktif dijalankan.
          </p>
        </div>

        <div className="relative flex items-center justify-between border-t border-[#FFF8E2]/20 pt-3 text-xs text-[#FFEFB9]">
          <span>Bisnis</span>
          <span className="font-mono">06</span>
        </div>
      </div>
    );
  }

  if (project.id === 'nowgracestudio' && !project.imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#BCD1DE] via-[#D8E5EE] to-[#FFF8E2] p-6 text-[#5E442E] ${className}`}
      >
        <div className="relative flex items-center justify-between text-xs font-mono text-[#5E442E]">
          <span>Next Business Project</span>
          <Frame className="h-4 w-4 text-[#5E442E]" aria-hidden="true" />
        </div>

        <div className="relative my-auto py-4">
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#5E442E]/25 bg-[#FFF8E2] p-2">
            <div className="h-5 w-4 rounded-xs border border-[#5E442E]/40 bg-[#FFEFB9]" />
            <div className="h-5 w-6 rounded-xs border border-[#5E442E]/40 bg-[#BCD1DE]" />
            <div className="h-5 w-4 rounded-xs border border-[#5E442E]/40 bg-[#5E442E]/20" />
          </div>
          <p className="font-display text-2xl font-semibold tracking-tight text-[#5E442E]">
            Nowgracestudio
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E442E]/85">
            Next business project yang berfokus pada produk kreatif scrapbook frame.
          </p>
        </div>

        <div className="relative flex items-center justify-between border-t border-[#5E442E]/20 pt-3 text-xs text-[#5E442E]">
          <span>Next Business Project</span>
          <span className="font-mono">07</span>
        </div>
      </div>
    );
  }

  if (!project.imageUrl || imageFailed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${ACCENT_GRADIENTS[project.accentColor]} p-6 text-center text-[#FFF8E2] ${className}`}
      >
        <Layers className="mb-2 h-7 w-7 text-[#FFEFB9]" aria-hidden="true" />
        <p className="font-display text-lg font-semibold">{project.title}</p>
        <p className="mt-1 text-xs text-[#FFEFB9]">{project.category}</p>
      </div>
    );
  }

  const containBackdrop =
    project.id === 'aplikasi-premium'
      ? 'bg-[#BCD1DE]/35'
      : project.id === 'blue-pink-shopee'
        ? 'bg-white'
        : project.id === 'nowgracestudio'
          ? 'bg-[#FFEFB9]/40'
          : 'bg-[#3E2C1D]';

  return (
    <img
      src={project.imageUrl}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`h-full w-full transition-transform duration-300 ${
        fit === 'contain'
          ? `${containBackdrop} object-contain p-1.5 group-hover:scale-[1.01]`
          : 'object-cover group-hover:scale-[1.03]'
      } ${className}`}
    />
  );
}
