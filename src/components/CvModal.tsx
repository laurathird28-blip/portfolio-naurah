import { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  COMMITTEE_ITEMS,
  ORGANIZATION_ROLES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import { buildCvPlainText } from '../utils/portfolio';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const [downloadedNotice, setDownloadedNotice] = useState(false);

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

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const content = buildCvPlainText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Naurah_Salwaa.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 2500);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3E2C1D]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="print-cv-sheet relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#3E2C1D] bg-[#5E442E] px-6 py-4 text-[#FFF8E2]">
          <div>
            <h2 id="cv-modal-title" className="font-display text-lg font-bold text-[#FFF8E2]">
              Curriculum Vitae — {PROFILE.fullName}
            </h2>
            <p className="text-xs text-[#FFEFB9]">
              Disusun 100% sesuai data brief tanpa tambahan informasi fiktif
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#3E2C1D] bg-[#FFEFB9] px-3.5 py-2 text-xs font-bold text-[#5E442E] hover:bg-[#FFF8E2]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#FFF8E2]/30 bg-[#3E2C1D] px-3.5 py-2 text-xs font-semibold text-[#FFF8E2] hover:bg-[#BCD1DE] hover:text-[#3E2C1D]"
            >
              {downloadedNotice ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FFEFB9]" aria-hidden="true" />
                  <span>CV Terunduh</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh File (.txt)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#FFF8E2]/30 text-[#FFF8E2] hover:bg-[#3E2C1D]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet Body */}
        <div className="overflow-y-auto bg-white p-6 sm:p-10">
          <div className="border-b-2 border-[#5E442E] pb-5">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#5E442E]">
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#7C5E44]">
              {PROFILE.field} · {PROFILE.major}
            </p>
            <p className="mt-2 text-xs text-[#7C5E44]">
              {PROFILE.domicile} · {PROFILE.email} · {PROFILE.socialHandle} · Tujuan:{' '}
              {PROFILE.goal}
            </p>
          </div>

          <div className="mt-6 space-y-6 text-sm">
            <section>
              <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                Ringkasan Profil
              </h4>
              <p className="mt-2 leading-relaxed text-[#5E442E]">{PROFILE.aboutFactualSummary}</p>
            </section>

            <section>
              <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                Pendidikan
              </h4>
              <p className="mt-2 font-semibold text-[#5E442E]">{PROFILE.education}</p>
              <p className="text-[#7C5E44]">Jurusan {PROFILE.major}</p>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                  Keahlian
                </h4>
                <ul className="mt-2 space-y-1 text-[#5E442E]">
                  {PROFILE.skills.map((skill) => (
                    <li key={skill}>· {skill}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                  Tools
                </h4>
                <p className="mt-2 leading-relaxed text-[#5E442E]">{PROFILE.tools.join(', ')}</p>
              </div>
            </section>

            <section>
              <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                Proyek Portofolio
              </h4>
              <ul className="mt-2 space-y-2">
                {PROJECTS.map((project, idx) => (
                  <li key={project.id} className="text-[#5E442E]">
                    <div>
                      <span className="font-semibold text-[#3E2C1D]">
                        {idx + 1}. {project.title}
                      </span>{' '}
                      ({project.category}
                      {project.statusLabel ? ` · ${project.statusLabel}` : ''}
                      {project.roleLabel ? ` · ${project.roleLabel}` : ''}) —{' '}
                      {project.briefSummary}
                    </div>
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="mt-1 space-y-0.5 pl-4 text-xs text-[#7C5E44]">
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>· {highlight}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="font-display text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
                Pengalaman Organisasi &amp; Kepanitiaan
              </h4>
              <div className="mt-2 space-y-2">
                {ORGANIZATION_ROLES.map((org) => (
                  <div key={org.id} className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold text-[#3E2C1D]">
                      {org.organization} — <span className="font-normal text-[#5E442E]">{org.role}</span>
                    </p>
                    <span className="font-mono text-xs text-[#7C5E44] tabular-nums shrink-0">
                      {org.period}
                    </span>
                  </div>
                ))}
              </div>
              <ul className="mt-3 space-y-1 text-xs text-[#5E442E]">
                {COMMITTEE_ITEMS.map((item) => (
                  <li key={item.id}>
                    <span className="font-mono text-[#7C5E44]">{item.number}.</span>{' '}
                    <strong className="font-semibold text-[#3E2C1D]">{item.event}</strong> —{' '}
                    {item.division} ({item.affiliation}, {item.year})
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-1 border-t border-[#BCD1DE] pt-4 text-xs text-[#7C5E44]">
              <p>
                <strong className="text-[#5E442E]">Prestasi:</strong> {PROFILE.achievementsNote}
              </p>
              <p>
                <strong className="text-[#5E442E]">Dokumentasi Karya:</strong>{' '}
                {PROFILE.documentationStatus}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
