import { useEffect } from 'react';
import { Bot, ExternalLink, FileText, Image as ImageIcon, MessageCircle, X } from 'lucide-react';
import type { PortfolioProject, ProjectAttachment } from '../data/portfolioData';
import { CATEGORY_LABELS_EN } from '../utils/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onAskAssistant: (question: string) => void;
}

function AttachmentIcon({
  kind,
  href,
}: {
  kind: ProjectAttachment['kind'];
  href: string;
}) {
  if (kind === 'pdf') {
    return <FileText className="h-4 w-4 shrink-0 text-[#5E442E]" aria-hidden="true" />;
  }
  if (kind === 'image') {
    return <ImageIcon className="h-4 w-4 shrink-0 text-[#5E442E]" aria-hidden="true" />;
  }
  if (href.includes('wa.me')) {
    return <MessageCircle className="h-4 w-4 shrink-0 text-[#3E2C1D]" aria-hidden="true" />;
  }
  return <ExternalLink className="h-4 w-4 shrink-0 text-[#5E442E]" aria-hidden="true" />;
}

export function ProjectModal({ project, onClose, onAskAssistant }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isShowcaseBoard =
    project.id === 'bentuk-verse' ||
    project.id === 'aplikasi-premium' ||
    project.id === 'blue-pink-shopee' ||
    project.id === 'nowgracestudio';
  const showcaseBgClass =
    project.id === 'aplikasi-premium'
      ? 'bg-[#BCD1DE]/35'
      : project.id === 'blue-pink-shopee'
        ? 'bg-white'
        : project.id === 'nowgracestudio'
          ? 'bg-[#FFEFB9]/40'
          : 'bg-[#3E2C1D]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#3E2C1D]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#5E442E] bg-[#FFF8E2] text-[#5E442E] shadow-sm transition-colors hover:bg-[#FFEFB9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          className={`w-full overflow-hidden border-b-2 border-[#5E442E] ${
            isShowcaseBoard
              ? `aspect-[3/2] max-h-[380px] ${showcaseBgClass}`
              : 'aspect-[16/9] max-h-[340px] bg-[#BCD1DE]/35'
          }`}
        >
          <ProjectVisual project={project} fit={isShowcaseBoard ? 'contain' : 'cover'} />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-[#7C5E44]">
            <span>{CATEGORY_LABELS_EN[project.category]}</span>
            {(project.statusLabelEn || project.statusLabel) && (
              <>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-bold text-[#5E442E]">
                  {project.statusLabelEn || project.statusLabel}
                </span>
              </>
            )}
            {(project.roleLabelEn || project.roleLabel) && (
              <>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{project.roleLabelEn || project.roleLabel}</span>
              </>
            )}
            {project.explicitTools.length > 0 && (
              <>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>Built with: {project.explicitTools.join(', ')}</span>
              </>
            )}
          </p>

          <h2
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold text-[#5E442E] sm:text-3xl"
          >
            {project.titleEn || project.title}
          </h2>
          {project.subtitleCredit && (
            <p className="mt-0.5 font-display text-xs italic text-[#7C5E44]">
              {project.subtitleCredit}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[#5E442E]">{project.briefSummaryEn}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#7C5E44]">
            {project.scopeNoteEn || project.scopeNote}
          </p>

          {(project.highlightsEn || project.highlights) &&
            (project.highlightsEn || project.highlights)!.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold tracking-wide text-[#7C5E44] uppercase">
                  {project.id === 'bentuk-verse'
                    ? 'What We Built & Tested'
                    : project.id === 'blue-pink-shopee'
                      ? 'Venture Journey & Validation'
                      : 'Key Highlights & Scope'}
                </h3>
                <ul className="mt-2.5 divide-y divide-[#5E442E]/15 border-y border-[#5E442E]/15">
                  {(project.highlightsEn || project.highlights)!.map((item) => (
                    <li key={item} className="py-2.5 text-sm leading-relaxed text-[#5E442E]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {project.attachments && project.attachments.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold tracking-wide text-[#7C5E44] uppercase">
                Links, Docs &amp; Visuals
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.attachments.map((attachment) => {
                  const isWhatsApp = attachment.href.includes('wa.me');
                  return (
                    <a
                      key={attachment.href}
                      href={attachment.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[42px] items-center justify-between gap-2 rounded-lg border-2 border-[#5E442E] px-3.5 py-2 text-xs font-bold text-[#5E442E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E] ${
                        isWhatsApp
                          ? 'bg-[#FFEFB9] hover:bg-[#BCD1DE]'
                          : 'bg-white hover:bg-[#FFEFB9]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <AttachmentIcon kind={attachment.kind} href={attachment.href} />
                        <span className="truncate">{attachment.labelEn || attachment.label}</span>
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-[#7C5E44]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
              {(project.externalDeliverableNoteEn || project.externalDeliverableNote) && (
                <p className="mt-2.5 text-xs leading-relaxed text-[#7C5E44]">
                  {project.externalDeliverableNoteEn || project.externalDeliverableNote}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#5E442E]/15 pt-5">
            <button
              type="button"
              onClick={() => {
                const title = project.titleEn || project.title;
                onClose();
                onAskAssistant(`Tell me more about ${title}.`);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-[#3E2C1D] bg-[#5E442E] px-4 py-2 text-xs font-bold text-[#FFF8E2] hover:bg-[#3E2C1D]"
            >
              <Bot className="h-4 w-4 text-[#FFEFB9]" aria-hidden="true" />
              <span>Ask AI About This</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border-2 border-[#5E442E] bg-white px-4 py-2 text-xs font-bold text-[#5E442E] hover:bg-[#FFEFB9]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
