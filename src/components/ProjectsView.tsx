import { useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { PROJECTS, type PortfolioProject, type ProjectCategory } from '../data/portfolioData';
import {
  CATEGORY_LABELS_EN,
  filterProjects,
  getCategoryCounts,
  PROJECT_CATEGORIES,
} from '../utils/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsViewProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = getCategoryCounts(PROJECTS);
  const filteredProjects = filterProjects(PROJECTS, selectedCategory, searchQuery);

  return (
    <section className="relative w-full bg-graph-paper text-[#5E442E]">
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-xs font-bold tracking-wider text-[#7C5E44] uppercase">
            Portfolio &amp; Side Hustles
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#5E442E] sm:text-5xl text-balance">
            Projects, Ventures &amp; What I&rsquo;m Building
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5E442E]/85">
            A mix of apps, WordPress builds, live startup pitches (Biomare &amp; Saisfi Digital
            Invites for BPC Ship 2026), my active digital shop, upcoming Nowgracestudio drops, and
            our February journaling hangout.
          </p>

          {/* Interactive Filter Toolbar & Search */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] p-1"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E] ${
                      isActive
                        ? 'bg-[#5E442E] text-[#FFEFB9] shadow-sm'
                        : 'text-[#5E442E] hover:bg-[#FFF8E2]'
                    }`}
                  >
                    <span>{CATEGORY_LABELS_EN[category]}</span>
                    <span className="ml-1.5 font-mono opacity-75 tabular-nums">
                      ({counts[category]})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C5E44]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, tools, or vibes..."
                className="w-full rounded-xl border-2 border-[#5E442E] bg-white py-2 pl-9 pr-9 text-sm text-[#5E442E] placeholder:text-[#7C5E44]/70 focus:bg-[#FFEFB9]/30 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#7C5E44] hover:text-[#5E442E]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#7C5E44]">
          <p data-testid="project-count" className="tabular-nums">
            Showing <strong className="text-[#5E442E]">{filteredProjects.length}</strong> of{' '}
            {PROJECTS.length} projects
          </p>
          {(selectedCategory !== 'Semua' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="cursor-pointer font-bold text-[#5E442E] underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty state or Bento grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-12 text-center shadow-xs">
            <p className="font-display text-2xl font-bold text-[#5E442E]">
              Nothing popped up for that search
            </p>
            <p className="mt-1 text-sm text-[#7C5E44]">
              Try picking &ldquo;All&rdquo; or clearing your keywords to see everything.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 cursor-pointer rounded-lg border-2 border-[#3E2C1D] bg-[#5E442E] px-4 py-2 text-xs font-bold text-[#FFF8E2] hover:bg-[#3E2C1D]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isFeaturedWide = index === 0 && filteredProjects.length >= 4;
              const displayTitle = project.titleEn || project.title;
              const displayStatus = project.statusLabelEn || project.statusLabel;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 ${
                    isFeaturedWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`w-full overflow-hidden border-b-2 border-[#5E442E] ${
                      project.id === 'bentuk-verse'
                        ? 'bg-[#3E2C1D]'
                        : project.id === 'blue-pink-shopee'
                          ? 'bg-white'
                          : project.id === 'nowgracestudio'
                            ? 'bg-[#FFEFB9]/40'
                            : 'bg-[#BCD1DE]/35'
                    } ${
                      project.id === 'bentuk-verse' && isFeaturedWide
                        ? 'aspect-[3/2]'
                        : isFeaturedWide
                          ? 'aspect-[16/9]'
                          : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectVisual
                      project={project}
                      fit={
                        project.id === 'bentuk-verse' || project.id === 'blue-pink-shopee'
                          ? 'contain'
                          : 'cover'
                      }
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#7C5E44]">
                        <span>{CATEGORY_LABELS_EN[project.category]}</span>
                        {displayStatus && (
                          <>
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-semibold text-[#5E442E]">{displayStatus}</span>
                          </>
                        )}
                        {project.explicitTools.length > 0 && (
                          <>
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span>{project.explicitTools.join(', ')}</span>
                          </>
                        )}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#5E442E]">
                        {displayTitle}
                      </h2>
                      {project.subtitleCredit && (
                        <p className="mt-0.5 font-display text-xs italic text-[#7C5E44]">
                          {project.subtitleCredit}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-[#5E442E]/85">
                        {project.briefSummaryEn}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#5E442E]/15 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5E442E] underline decoration-[#BCD1DE] decoration-2 underline-offset-4 hover:decoration-[#5E442E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
                      >
                        <span>Check It Out</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-xs text-[#7C5E44] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
