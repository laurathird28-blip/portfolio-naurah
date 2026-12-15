/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE, type PageId, type PortfolioProject } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { ProjectsView } from './components/ProjectsView';
import { ExperienceView } from './components/ExperienceView';
import { ConceptSitemapView } from './components/ConceptSitemapView';
import { ContactView } from './components/ContactView';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('beranda');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div
      data-active-page={activePage}
      className="flex min-h-screen flex-col bg-graph-paper text-[#5E442E]"
    >
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenCv={() => setCvModalOpen(true)}
      />

      <main className="flex flex-1 flex-col overflow-x-clip">
        <motion.div
          key={activePage}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-1 flex-col [&>*]:flex-1"
        >
          {activePage === 'beranda' && (
            <HomeView
              onNavigate={handleNavigate}
              onSelectProject={setSelectedProject}
              onOpenCv={() => setCvModalOpen(true)}
              onOpenAssistant={() => {}}
            />
          )}
          {activePage === 'proyek' && (
            <ProjectsView onSelectProject={setSelectedProject} />
          )}
          {activePage === 'pengalaman' && <ExperienceView />}
          {activePage === 'konsep' && (
            <ConceptSitemapView onNavigate={handleNavigate} />
          )}
          {activePage === 'kontak' && (
            <ContactView
              onOpenCv={() => setCvModalOpen(true)}
              onOpenAssistant={() => {}}
            />
          )}
        </motion.div>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="no-print border-t-2 border-[#5E442E] bg-[#FFF8E2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-lg font-bold text-[#5E442E]">{PROFILE.fullName}</p>
            <p className="mt-0.5 text-xs text-[#7C5E44]">
              {PROFILE.major} · {PROFILE.education} · {PROFILE.domicile}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5E442E]">
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>
            <span>{PROFILE.socialHandle}</span>
            <button
              type="button"
              onClick={() => handleNavigate('konsep')}
              className="cursor-pointer font-semibold text-[#5E442E] underline decoration-[#BCD1DE] decoration-2 underline-offset-4 hover:decoration-[#5E442E]"
            >
              Konsep &amp; Sitemap
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskAssistant={() => {}}
      />

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
