import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import type { PageId } from '../data/portfolioData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenCv: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'konsep', label: 'Konsep' },
  { id: 'kontak', label: 'Kontak' },
];

export function Navbar({ activePage, onNavigate, onOpenCv }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b-2 border-[#3E2C1D] bg-[#5E442E] text-[#FFF8E2]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('beranda')}
          className="cursor-pointer font-display text-2xl font-bold tracking-tight text-[#FFF8E2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFEFB9]"
        >
          Naurah Salwaa
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FFF8E2]/85"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFEFB9] ${
                  isActive
                    ? 'font-semibold text-[#FFEFB9]'
                    : 'text-[#FFF8E2]/85 hover:text-[#FFEFB9]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#FFEFB9] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#3E2C1D] bg-[#FFEFB9] px-4 py-2 text-xs font-bold text-[#5E442E] transition-colors duration-150 hover:bg-[#FFF8E2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEFB9]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#FFF8E2]/25 text-[#FFF8E2] md:hidden hover:bg-[#3E2C1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEFB9]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-[#3E2C1D] bg-[#5E442E] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFEFB9] font-semibold text-[#5E442E]'
                      : 'text-[#FFF8E2] hover:bg-[#3E2C1D]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#5E442E]">Aktif</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
