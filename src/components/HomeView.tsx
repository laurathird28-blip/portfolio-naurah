import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  Check,
  Download,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Pencil,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  EDUCATION_TEMPLATE,
  PROFILE,
  PROJECTS,
  type PageId,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import {
  CATEGORY_LABELS_EN,
  filterProjects,
  PROJECT_CATEGORIES,
} from '../utils/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenCv: () => void;
  onOpenAssistant: () => void;
}

interface ProfileCardDraft {
  universityName: string;
  universityProgram: string;
  universityPeriod: string;
  highSchoolName: string;
  highSchoolPeriod: string;
  middleSchoolName: string;
  middleSchoolPeriod: string;
  languages: string;
}

const STORAGE_PHOTO_KEY = 'naurah_portfolio_photo';
const STORAGE_EDU_KEY = 'naurah_portfolio_education_template';

const FOCUS_TABS = [
  {
    id: 'planning',
    chipLabel: 'Aura · Planning',
    headline: 'Project Planning & Venture Strategy',
    summary:
      'Experienced leading mobile & digital business projects—from 45-respondent Likert validation on BentukVerse (94.48% score) to Wadhwani Venture Journey modeling on Blue & Pink (77.77% viability index).',
  },
  {
    id: 'website',
    chipLabel: 'Naura · Web & AI',
    headline: 'Website Base AI & Digital Storefronts',
    summary:
      'Building WordPress storefronts for Leo Pictures and Blue & Pink (bluepinkdotid.wordpress.com), MIT App Inventor prototypes, and productive workflows powered by Google AI Pro and Claude.',
  },
  {
    id: 'editing',
    chipLabel: 'Naes · Creative',
    headline: 'Motion Graphic, Vlog, Transitions & Canva Flyers',
    summary:
      'Hands-on with vlog content, video transition trends, Canva flyer design, photo/video editing (CapCut & Canva), and public speaking across HIPMI Divisi Creative, UKM Assalam, and UKM DCFC Film—gearing up for journaling, lifestyle, and vlog content in early 2027.',
  },
] as const;

const APPROACH_NOTES = [
  {
    number: '01',
    title: 'Personal',
    subtitle: 'Story-First Planning',
    detail:
      'Structured planning rooted in real user empathy—validated across 30 customer interviews and 45 app testers.',
    tilt: '-rotate-1',
  },
  {
    number: '02',
    title: 'Creative',
    subtitle: 'Visuals & Motion',
    detail:
      'Blending Canva design, motion graphics, and CapCut video editing for campus organizations and digital brands.',
    tilt: 'rotate-1',
  },
  {
    number: '03',
    title: 'Digital-Ready',
    subtitle: 'AI & Web Execution',
    detail:
      'Practical execution across WordPress, MIT App Inventor, Google AI Pro, and Claude for rapid business launches.',
    tilt: '-rotate-1',
  },
  {
    number: '04',
    title: 'Collaborative',
    subtitle: 'Campus & Community',
    detail:
      'Proven communicator across UKM Assalam Medkom, HIPMI PT Creative, Berkurban.org PR, and Generasi Qurani.',
    tilt: 'rotate-1',
  },
] as const;

export function HomeView({
  onNavigate,
  onSelectProject,
  onOpenCv,
  onOpenAssistant,
}: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Semua');
  const [boardSearch, setBoardSearch] = useState('');
  const [activeFocusId, setActiveFocusId] = useState<(typeof FOCUS_TABS)[number]['id']>('planning');
  const [portraitDataUrl, setPortraitDataUrl] = useState<string | null>('/assets/naurah-portrait.jpg');
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [profileCard, setProfileCard] = useState<ProfileCardDraft>({ ...EDUCATION_TEMPLATE });

  useEffect(() => {
    try {
      const savedPhoto = window.localStorage.getItem(STORAGE_PHOTO_KEY);
      if (savedPhoto) {
        setPortraitDataUrl(savedPhoto);
      }
      const savedEdu = window.localStorage.getItem(STORAGE_EDU_KEY);
      if (savedEdu) {
        const parsed = JSON.parse(savedEdu) as Partial<ProfileCardDraft>;
        setProfileCard((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPortraitDataUrl(reader.result);
        try {
          window.localStorage.setItem(STORAGE_PHOTO_KEY, reader.result);
        } catch {
          // Ignore quota errors
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPortraitDataUrl(null);
    try {
      window.localStorage.removeItem(STORAGE_PHOTO_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleSaveCard = () => {
    setIsEditingCard(false);
    try {
      window.localStorage.setItem(STORAGE_EDU_KEY, JSON.stringify(profileCard));
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleResetCard = () => {
    const reset = { ...EDUCATION_TEMPLATE };
    setProfileCard(reset);
    try {
      window.localStorage.removeItem(STORAGE_EDU_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const activeFocus = FOCUS_TABS.find((t) => t.id === activeFocusId) || FOCUS_TABS[0];
  const filteredProjects = filterProjects(PROJECTS, activeFilter, boardSearch);
  const visibleProjects = boardSearch.trim() ? filteredProjects : filteredProjects.slice(0, 4);

  const miniGalleryIds = ['bentuk-verse', 'blue-pink-shopee', 'aplikasi-premium', 'leo-pictures'];
  const miniGalleryProjects = miniGalleryIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is PortfolioProject => Boolean(p));

  return (
    <div className="relative w-full bg-graph-paper pb-16 text-[#5E442E]">
      <div className="space-y-14">
        {/* 1. BINDER-CLIPPED CREATIVE PORTFOLIO HERO + FRAMED PORTRAIT */}
        <section className="bg-graph-paper-walnut border-b-2 border-[#3E2C1D] px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {/* Clipped Vanilla Cream Editorial Card */}
            <div className="relative rounded-2xl border-2 border-[#3E2C1D] bg-[#FFF8E2] p-6 shadow-md sm:p-10">
              {/* Top Metallic Binder Clip SVG Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2"
              >
                <svg width="64" height="36" viewBox="0 0 64 36" fill="none">
                  <path
                    d="M22 14V9C22 4.58172 25.5817 1 30 1H34C38.4183 1 42 4.58172 42 9V14"
                    stroke="#BCD1DE"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <rect
                    x="10"
                    y="12"
                    width="44"
                    height="20"
                    rx="4"
                    fill="#5E442E"
                    stroke="#3E2C1D"
                    strokeWidth="2"
                  />
                  <rect x="16" y="17" width="32" height="3" rx="1.5" fill="#FFEFB9" />
                </svg>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-8 pt-2 lg:grid-cols-12">
                {/* Left Column: Playful Editorial Display Hero */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-mono text-xs font-medium text-[#7C5E44]">
                        Creative Portfolio · {PROFILE.field} · Bandar Lampung
                      </p>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1 rounded-md border border-[#5E442E]/25 bg-[#FFEFB9] px-2 py-0.5 font-mono text-[11px] font-bold text-[#5E442E]"
                      >
                        <Star className="h-3 w-3 fill-[#5E442E]" />
                        &rsquo;26
                      </span>
                    </div>

                    <h1
                      className="mt-4 font-display font-bold tracking-tight text-[#5E442E] text-balance"
                      style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4rem)', lineHeight: 1.04 }}
                    >
                      Hi, I&rsquo;m Naurah Salwaa —{' '}
                      <span className="italic underline decoration-[#BCD1DE] decoration-4 underline-offset-4">
                        turning digital ideas
                      </span>{' '}
                      into creative work.
                    </h1>

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5E442E]/90">
                      You can call me{' '}
                      <strong className="font-bold text-[#3E2C1D]">
                        {PROFILE.nicknames.join(', ')}
                      </strong>
                      . I&rsquo;m a Digital Business student at {PROFILE.education}, based in
                      Langkapura, Bandar Lampung. Right now, I focus on project planning, AI-based
                      websites, motion graphics, public speaking, vlog creation, transition trends,
                      and Canva-based flyer design—while preparing journaling, lifestyle, and vlog
                      content in early 2027. I&rsquo;m open to internships and jobs.
                    </p>
                  </div>

                  {/* Action Cluster inspired by Reference 1's PLAY block + Reference 2's barcode credential */}
                  <div className="mt-8 flex flex-col gap-4 border-t-2 border-dashed border-[#5E442E]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('proyek')}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#5E442E] bg-[#BCD1DE] px-5 py-2.5 text-sm font-bold text-[#3E2C1D] shadow-xs transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFEFB9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
                      >
                        <Play className="h-4 w-4 fill-[#5E442E]" aria-hidden="true" />
                        <span>Explore Projects</span>
                      </button>

                      <button
                        type="button"
                        onClick={onOpenAssistant}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] px-4 py-2.5 text-sm font-semibold text-[#5E442E] transition-colors hover:bg-[#FFF8E2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
                      >
                        <Bot className="h-4 w-4" aria-hidden="true" />
                        <span>Ask AI Assistant</span>
                      </button>

                      <button
                        type="button"
                        onClick={onOpenCv}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#5E442E] underline decoration-[#5E442E]/50 underline-offset-4 hover:decoration-[#5E442E] whitespace-nowrap shrink-0"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Preview CV</span>
                      </button>
                    </div>

                    {/* Minimal Graphic Barcode Detail from Reference 2 */}
                    <div
                      aria-hidden="true"
                      className="hidden items-end gap-[2px] opacity-75 xl:flex"
                    >
                      {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1].map((w, idx) => (
                        <span
                          key={idx}
                          className="inline-block h-7 bg-[#5E442E]"
                          style={{ width: `${w * 2}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Framed Portrait Card on Powder Blue Backdrop */}
                <div className="flex flex-col justify-between rounded-2xl border-2 border-[#5E442E] bg-[#BCD1DE] p-4 sm:p-5 lg:col-span-5">
                  <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#5E442E] bg-[#FFF8E2]">
                    {portraitDataUrl ? (
                      <img
                        src={portraitDataUrl}
                        alt={PROFILE.fullName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF8E2] via-[#BCD1DE]/35 to-[#FFEFB9]/65 p-6 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#5E442E] bg-[#5E442E] text-[#FFF8E2] shadow-sm">
                          <span className="font-display text-3xl font-bold tracking-tight">NS</span>
                        </div>
                        <p className="mt-3 font-display text-2xl font-bold text-[#5E442E]">
                          {PROFILE.fullName}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#7C5E44]">
                          {PROFILE.socialHandle} · Portrait Space
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#5E442E]/25 bg-[#FFF8E2] px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#5E442E] truncate">
                        {PROFILE.fullName}
                      </p>
                      <p className="text-[11px] text-[#7C5E44] truncate">
                        {PROFILE.major} · {PROFILE.domicile}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#5E442E] bg-[#FFEFB9] px-3 py-1.5 text-xs font-bold text-[#5E442E] transition-colors hover:bg-[#5E442E] hover:text-[#FFF8E2]">
                        <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{portraitDataUrl ? 'Change Photo' : 'Add Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      {portraitDataUrl && (
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          aria-label="Remove uploaded photo"
                          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#5E442E]/30 bg-white p-1.5 text-[#5E442E] hover:bg-[#FFEFB9]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-column Summary Strip directly below hero card */}
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-xl border-2 border-[#3E2C1D] bg-[#FFF8E2] p-4 shadow-xs">
                <p className="font-mono text-xs text-[#7C5E44] tabular-nums">01</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#5E442E] tabular-nums">
                  {PROJECTS.length} Projects &amp; Ventures
                </p>
                <p className="mt-0.5 text-xs text-[#7C5E44]">
                  Apps, Websites, Proposals, Business &amp; Events
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#3E2C1D] bg-[#FFEFB9] p-4 shadow-xs">
                <p className="font-mono text-xs text-[#7C5E44] tabular-nums">02</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#5E442E] tabular-nums">
                  4 Organizations
                </p>
                <p className="mt-0.5 text-xs text-[#7C5E44]">UKM Assalam, HIPMI PT, DCFC, GQ</p>
              </div>
              <div className="rounded-xl border-2 border-[#3E2C1D] bg-[#BCD1DE] p-4 shadow-xs">
                <p className="font-mono text-xs text-[#3E2C1D]/75 tabular-nums">03</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#3E2C1D] tabular-nums">
                  10 Committees
                </p>
                <p className="mt-0.5 text-xs text-[#3E2C1D]/80">
                  Medkom, Creative &amp; Event Divisions
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#3E2C1D] bg-[#FFF8E2] p-4 shadow-xs">
                <p className="font-mono text-xs text-[#7C5E44] tabular-nums">04</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#5E442E] tabular-nums">
                  6 Core Tools
                </p>
                <p className="mt-0.5 text-xs text-[#7C5E44]">Canva, WordPress, AI &amp; CapCut</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. RETRO SCRAPBOOK BROWSER WINDOW + CREATOR PROFILE & EDITABLE EDUCATION */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-[#BCD1DE] shadow-md">
            {/* Walnut Brown Browser Bar with Buttercream Search Input (Reference 1 middle header) */}
            <div className="flex flex-col gap-3 border-b-2 border-[#5E442E] bg-[#5E442E] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex flex-1 items-center gap-2 sm:max-w-lg">
                <label htmlFor="scrapbook-search" className="sr-only">
                  Search projects or keywords
                </label>
                <div className="relative flex-1">
                  <input
                    id="scrapbook-search"
                    type="search"
                    value={boardSearch}
                    onChange={(e) => setBoardSearch(e.target.value)}
                    placeholder="hey who's Naurah Salwaa? Search projects, tools, or keywords..."
                    className="w-full rounded-full border-2 border-[#3E2C1D] bg-[#FFEFB9] py-1.5 pl-4 pr-8 text-xs font-medium text-[#5E442E] placeholder:text-[#7C5E44] focus:bg-[#FFF8E2] focus:outline-none"
                  />
                  {boardSearch && (
                    <button
                      type="button"
                      onClick={() => setBoardSearch('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#5E442E] hover:text-[#3E2C1D]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <a
                  href="#selected-work"
                  aria-label="Jump to filtered projects"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFF8E2]/30 bg-[#3E2C1D] text-[#FFEFB9] transition-colors hover:bg-[#FFEFB9] hover:text-[#5E442E]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="font-display text-2xl font-bold italic tracking-tight text-[#FFEFB9] whitespace-nowrap shrink-0">
                Naurah Salwaa
              </p>
            </div>

            {/* Inner 2-Column Spread */}
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
              {/* Left Vertical Walnut Feature Card ("hi! it's me Aura!") */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-[#3E2C1D] bg-[#5E442E] p-5 text-[#FFF8E2] lg:col-span-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-2xl border-2 border-[#3E2C1D] bg-[#FFEFB9] px-4 py-2 text-xs font-bold leading-snug text-[#5E442E] shadow-xs">
                    hi! it&rsquo;s me{' '}
                    <span className="block font-display text-base italic">Aura / Naura!</span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAssistant}
                    aria-label="Open AI Assistant"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#3E2C1D] bg-[#FFF8E2] text-[#5E442E] transition-colors hover:bg-[#FFEFB9]"
                  >
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Vertical Showcase Portrait / Brand Anchor */}
                <div className="my-5 flex flex-1 flex-col overflow-hidden rounded-xl border-2 border-[#FFF8E2]/25 bg-[#3E2C1D]/60 p-4 text-center">
                  {portraitDataUrl ? (
                    <img
                      src={portraitDataUrl}
                      alt={PROFILE.fullName}
                      className="h-full min-h-[280px] w-full flex-1 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-between rounded-lg border border-dashed border-[#FFEFB9]/40 bg-gradient-to-b from-[#6C4E35] to-[#3E2C1D] px-5 py-7">
                      <span className="font-mono text-[11px] tracking-wider text-[#FFEFB9]/85 uppercase">
                        {PROFILE.socialHandle} · Creative Archive
                      </span>

                      <div className="my-4 flex flex-col items-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#FFEFB9]/45 bg-[#3E2C1D] shadow-sm">
                          <span className="font-display text-4xl font-bold italic text-[#FFEFB9]">
                            NS
                          </span>
                        </div>
                        <p className="mt-4 font-display text-3xl font-semibold text-[#FFF8E2]">
                          {PROFILE.fullName}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#BCD1DE]">
                          {PROFILE.education} · {PROFILE.major}
                        </p>
                      </div>

                      <div className="w-full rounded-lg border border-[#FFEFB9]/25 bg-[#3E2C1D]/70 px-3 py-2">
                        <p className="font-mono text-[11px] text-[#FFEFB9]">
                          Target 2027 · Journaling, Lifestyle &amp; Vlog
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="w-full cursor-pointer rounded-full border-2 border-[#3E2C1D] bg-[#FFF8E2] px-4 py-2.5 text-center font-display text-base font-bold text-[#5E442E] transition-colors hover:bg-[#FFEFB9]"
                >
                  biography &amp; full CV
                </button>
              </div>

              {/* Right Column: Interactive Focus Tabs + Ruled Creator Profile / Editable Education */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-8">
                {/* 3 Interactive Buttercream Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Focus roles"
                  className="flex flex-wrap items-center gap-2"
                >
                  {FOCUS_TABS.map((tab) => {
                    const selected = activeFocusId === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveFocusId(tab.id)}
                        className={`cursor-pointer rounded-full border-2 border-[#5E442E] px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E] ${
                          selected
                            ? 'bg-[#5E442E] text-[#FFEFB9]'
                            : 'bg-[#FFEFB9] text-[#5E442E] hover:bg-[#FFF8E2]'
                        }`}
                      >
                        {tab.chipLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Note Card */}
                <div className="rounded-xl border-2 border-[#5E442E] bg-[#FFF8E2] p-4">
                  <p className="font-display text-xl font-bold text-[#5E442E]">
                    {activeFocus.headline}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5E442E]/90">
                    {activeFocus.summary}
                  </p>
                </div>

                {/* Two Walnut Strip Bars with Buttercream Action Buttons (Reference 1 style) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3 rounded-full border-2 border-[#3E2C1D] bg-[#5E442E] px-5 py-2.5 text-[#FFF8E2]">
                    <span className="font-display text-base font-bold sm:text-lg truncate">
                      Naurah Salwaa · {PROFILE.field}
                    </span>
                    <button
                      type="button"
                      onClick={onOpenCv}
                      className="cursor-pointer rounded-full border border-[#3E2C1D] bg-[#FFEFB9] px-4 py-1 text-xs font-bold text-[#5E442E] hover:bg-[#FFF8E2] whitespace-nowrap shrink-0"
                    >
                      open CV
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-full border-2 border-[#3E2C1D] bg-[#5E442E] px-5 py-2.5 text-[#FFF8E2]">
                    <span className="font-display text-base font-bold sm:text-lg truncate">
                      {PROJECTS.length} Projects, Business &amp; Events
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('proyek')}
                      className="cursor-pointer rounded-full border border-[#3E2C1D] bg-[#FFEFB9] px-4 py-1 text-xs font-bold text-[#5E442E] hover:bg-[#FFF8E2] whitespace-nowrap shrink-0"
                    >
                      select
                    </button>
                  </div>
                </div>

                {/* Ruled CREATOR PROFILE + Editable EDUCATION HISTORY Sheet (Reference 2 Slide 3) */}
                <div className="rounded-xl border-2 border-[#5E442E] bg-[#FFF8E2] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#5E442E] pb-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-[#5E442E]" aria-hidden="true" />
                      <h2 className="font-display text-2xl font-bold text-[#5E442E]">
                        Creator Profile &amp; Education History
                      </h2>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isEditingCard ? (
                        <>
                          <button
                            type="button"
                            onClick={handleResetCard}
                            aria-label="Reset template fields"
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#5E442E]/40 bg-white px-2.5 py-1 text-xs font-medium text-[#5E442E] hover:bg-[#FFEFB9]"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            <span>Reset</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleSaveCard}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#3E2C1D] bg-[#5E442E] px-2.5 py-1 text-xs font-semibold text-[#FFF8E2] hover:bg-[#3E2C1D]"
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>Save</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsEditingCard(true)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#5E442E] bg-[#FFEFB9] px-3 py-1 text-xs font-bold text-[#5E442E] hover:bg-[#BCD1DE]"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {isEditingCard ? (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#5E442E]/30 bg-[#FFEFB9]/40 p-3 space-y-2">
                        <label className="block text-[11px] font-semibold text-[#5E442E]">
                          University / Campus
                          <input
                            type="text"
                            value={profileCard.universityName}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, universityName: e.target.value })
                            }
                            className="mt-1 w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            aria-label="University program"
                            value={profileCard.universityProgram}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, universityProgram: e.target.value })
                            }
                            className="w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                          <input
                            type="text"
                            aria-label="University years"
                            value={profileCard.universityPeriod}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, universityPeriod: e.target.value })
                            }
                            className="w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#5E442E]/30 bg-[#FFEFB9]/40 p-3 space-y-2">
                        <label className="block text-[11px] font-semibold text-[#5E442E]">
                          Senior High School
                          <input
                            type="text"
                            value={profileCard.highSchoolName}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, highSchoolName: e.target.value })
                            }
                            className="mt-1 w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                        </label>
                        <input
                          type="text"
                          aria-label="High school major and year"
                          value={profileCard.highSchoolPeriod}
                          onChange={(e) =>
                            setProfileCard({ ...profileCard, highSchoolPeriod: e.target.value })
                          }
                          className="w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                        />
                      </div>

                      <div className="rounded-xl border border-[#5E442E]/30 bg-[#FFEFB9]/40 p-3 space-y-2">
                        <label className="block text-[11px] font-semibold text-[#5E442E]">
                          Junior High School
                          <input
                            type="text"
                            value={profileCard.middleSchoolName}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, middleSchoolName: e.target.value })
                            }
                            className="mt-1 w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                        </label>
                        <input
                          type="text"
                          aria-label="Junior high school years"
                          value={profileCard.middleSchoolPeriod}
                          onChange={(e) =>
                            setProfileCard({ ...profileCard, middleSchoolPeriod: e.target.value })
                          }
                          className="w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                        />
                      </div>

                      <div className="rounded-xl border border-[#5E442E]/30 bg-[#FFEFB9]/40 p-3">
                        <label className="block text-[11px] font-semibold text-[#5E442E]">
                          Languages
                          <input
                            type="text"
                            value={profileCard.languages}
                            onChange={(e) =>
                              setProfileCard({ ...profileCard, languages: e.target.value })
                            }
                            className="mt-1 w-full rounded-md border border-[#5E442E]/40 bg-white px-2.5 py-1.5 text-xs text-[#5E442E] focus:border-[#5E442E] focus:outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-2">
                      {/* Ruled Creator Profile Spec Table */}
                      <dl className="divide-y divide-[#5E442E]/15 text-xs">
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="font-mono font-bold text-[#7C5E44] uppercase">Field</dt>
                          <dd className="text-right font-semibold text-[#5E442E]">
                            {PROFILE.field}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="font-mono font-bold text-[#7C5E44] uppercase">Tools</dt>
                          <dd className="text-right font-medium text-[#5E442E]">
                            {PROFILE.tools.join(', ')}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="font-mono font-bold text-[#7C5E44] uppercase">
                            Availability
                          </dt>
                          <dd className="text-right font-medium text-[#5E442E]">
                            Internships &amp; Jobs
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="font-mono font-bold text-[#7C5E44] uppercase">
                            Languages
                          </dt>
                          <dd className="text-right font-medium text-[#5E442E]">
                            {profileCard.languages}
                          </dd>
                        </div>
                      </dl>

                      {/* Editable Education History List */}
                      <ol className="divide-y divide-[#5E442E]/15 text-xs">
                        <li className="py-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-bold text-[#5E442E]">{profileCard.universityName}</p>
                            <span className="font-mono text-[11px] font-semibold text-[#5E442E] shrink-0">
                              Current
                            </span>
                          </div>
                          <p className="mt-0.5 text-[#7C5E44]">
                            {profileCard.universityProgram} · {profileCard.universityPeriod}
                          </p>
                        </li>
                        <li className="py-2">
                          <p className="font-semibold text-[#5E442E]">
                            {profileCard.highSchoolName}
                          </p>
                          <p className="mt-0.5 text-[#7C5E44]">{profileCard.highSchoolPeriod}</p>
                        </li>
                        <li className="py-2">
                          <p className="font-semibold text-[#5E442E]">
                            {profileCard.middleSchoolName}
                          </p>
                          <p className="mt-0.5 text-[#7C5E44]">{profileCard.middleSchoolPeriod}</p>
                        </li>
                      </ol>
                    </div>
                  )}
                </div>

                {/* 4 Mini Thumbnail Frames (bottom-right gallery strip from Reference 1) */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {miniGalleryProjects.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProject(item)}
                      className="group overflow-hidden rounded-xl border-2 border-[#5E442E] bg-[#FFF8E2] text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#5E442E]/25 bg-white">
                        <ProjectVisual
                          project={item}
                          fit={
                            item.id === 'bentuk-verse' || item.id === 'blue-pink-shopee'
                              ? 'contain'
                              : 'cover'
                          }
                        />
                      </div>
                      <p className="truncate px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#5E442E]">
                        {item.titleEn || item.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. "WHY WORK WITH NAURAH?" 4 WASHI-TAPED STICKY NOTES (Reference 2 Slide 2) */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-3 border-b-2 border-[#5E442E]/20 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-[#7C5E44]">Core Strengths</p>
                <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#5E442E] sm:text-4xl text-balance">
                  Why Work With Naurah?
                </h2>
              </div>
              <p className="font-mono text-xs font-semibold text-[#5E442E]">
                MY CREATIVE APPROACH · PLANNING + STORYTELLING + VISUALS
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_NOTES.map((note) => (
                <div
                  key={note.number}
                  className={`relative rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] p-5 pt-7 shadow-sm transition-transform duration-150 hover:rotate-0 ${note.tilt}`}
                >
                  {/* Washi Tape Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-xs border border-[#3E2C1D] bg-[#5E442E]"
                  >
                    <div className="flex h-full items-center justify-around px-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFF8E2]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BCD1DE]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFEFB9]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#7C5E44] tabular-nums">
                      {note.number}
                    </span>
                    <Star className="h-4 w-4 fill-[#5E442E] text-[#5E442E]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold italic text-[#5E442E]">
                    {note.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-[#7C5E44]">{note.subtitle}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#5E442E]/90">{note.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. "FILE PROJECTS NAURAH" SHELF & FILTERABLE SHOWCASE (Reference 1 Bottom + Reference 2 Campaigns) */}
        <section id="selected-work" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-md">
            {/* Walnut Brown Folder Header Bar */}
            <div className="flex flex-col gap-4 border-b-2 border-[#3E2C1D] bg-[#5E442E] px-5 py-4 text-[#FFF8E2] lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2.5">
                <FolderOpen className="h-5 w-5 text-[#FFEFB9]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#FFF8E2]">
                    File Projects Naurah
                  </h2>
                  <p className="text-xs text-[#FFEFB9]/85">
                    Selected Work · Business Ventures &amp; Upcoming Events
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-[#FFF8E2]/20 bg-[#3E2C1D] p-1"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isSelected = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveFilter(category)}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEFB9] ${
                        isSelected
                          ? 'bg-[#FFEFB9] text-[#5E442E] shadow-sm'
                          : 'text-[#FFF8E2]/85 hover:text-[#FFEFB9]'
                      }`}
                    >
                      {CATEGORY_LABELS_EN[category]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {boardSearch.trim() && (
                <div className="mb-4 flex items-center justify-between rounded-xl border border-[#5E442E]/25 bg-[#FFEFB9] px-4 py-2 text-xs text-[#5E442E]">
                  <span>
                    Showing <strong>{visibleProjects.length}</strong> results for &ldquo;
                    {boardSearch.trim()}&rdquo;
                  </span>
                  <button
                    type="button"
                    onClick={() => setBoardSearch('')}
                    className="cursor-pointer font-bold underline"
                  >
                    Clear search
                  </button>
                </div>
              )}

              {visibleProjects.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-[#5E442E]/30 bg-[#FFEFB9]/40 p-10 text-center">
                  <p className="font-display text-2xl font-bold text-[#5E442E]">
                    No matching projects found
                  </p>
                  <p className="mt-1 text-xs text-[#7C5E44]">
                    Try another keyword or switch back to All categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter('Semua');
                      setBoardSearch('');
                    }}
                    className="mt-4 cursor-pointer rounded-lg border-2 border-[#3E2C1D] bg-[#5E442E] px-4 py-2 text-xs font-bold text-[#FFF8E2]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {visibleProjects.map((project) => (
                    <article
                      key={project.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden border-b-2 border-[#5E442E] ${
                          project.id === 'bentuk-verse'
                            ? 'bg-[#3E2C1D]'
                            : project.id === 'blue-pink-shopee'
                              ? 'bg-white'
                              : project.id === 'nowgracestudio'
                                ? 'bg-[#FFEFB9]/40'
                                : 'bg-[#FFF8E2]'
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
                      <div className="flex flex-1 flex-col justify-between bg-[#FFF8E2] p-6">
                        <div>
                          <p className="text-xs font-medium text-[#7C5E44]">
                            <span>{CATEGORY_LABELS_EN[project.category]}</span>
                            {(project.statusLabelEn || project.statusLabel) && (
                              <>
                                <span className="mx-2" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-semibold text-[#5E442E]">
                                  {project.statusLabelEn || project.statusLabel}
                                </span>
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
                          <h3 className="mt-2 font-display text-2xl font-bold text-[#5E442E]">
                            {project.titleEn || project.title}
                          </h3>
                          {project.subtitleCredit && (
                            <p className="mt-0.5 font-display text-xs italic text-[#7C5E44]">
                              {project.subtitleCredit}
                            </p>
                          )}
                          <p className="mt-2 text-sm leading-relaxed text-[#5E442E]/85">
                            {project.briefSummaryEn}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-[#5E442E]/20 pt-4">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5E442E] underline decoration-[#BCD1DE] decoration-2 underline-offset-4 hover:decoration-[#5E442E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E]"
                          >
                            <span>View Project Details</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('proyek')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] px-4 py-2 text-sm font-bold text-[#5E442E] transition-colors hover:bg-[#BCD1DE]"
                >
                  <span>See all {PROJECTS.length} projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SKILLS, TOOLS & EXPERIENCE CTA + EDITORIAL NOTICE BANNER */}
        <section className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-xs sm:p-8 lg:col-span-6">
              <p className="font-mono text-xs font-bold text-[#7C5E44]">Skills &amp; Tools</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#5E442E]">
                What I Bring to a Team
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E442E]/85">
                I combine project planning, AI-based website creation, and motion graphics with
                public speaking, vlog content, video transition trends, and Canva-based flyer
                design—preparing to launch journaling, lifestyle, and vlog content in early 2027.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="text-xs font-bold text-[#7C5E44] uppercase">Core Skills</h3>
                  <ul className="mt-2.5 divide-y divide-[#5E442E]/15 border-y border-[#5E442E]/15">
                    {PROFILE.skills.map((skill, index) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between py-2 text-sm font-semibold text-[#5E442E]"
                      >
                        <span>{skill}</span>
                        <span className="font-mono text-xs text-[#7C5E44] tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-[#7C5E44] uppercase">Tools I Use</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E442E]">
                    {PROFILE.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#3E2C1D] bg-[#5E442E] p-6 text-[#FFF8E2] shadow-sm sm:p-8 lg:col-span-6">
              <div>
                <p className="font-mono text-xs text-[#FFEFB9]">Experience &amp; Strategy</p>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#FFF8E2]">
                  Explore My Campus Organizations &amp; Portfolio Concept
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#FFF8E2]/85">
                  Outside my Digital Business coursework, I stay active in student media, creative
                  event divisions, film communities, and social volunteering across 2025–2026. Feel
                  free to review my committee timeline or see the personal branding concept behind
                  this site.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onNavigate('pengalaman')}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-[#FFF8E2]/25 bg-[#3E2C1D] px-4 py-3 text-left text-sm font-semibold text-[#FFEFB9] transition-colors hover:bg-[#BCD1DE] hover:text-[#3E2C1D]"
                >
                  <span>Organizations &amp; Events</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('konsep')}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-[#FFF8E2]/25 bg-[#3E2C1D] px-4 py-3 text-left text-sm font-semibold text-[#FFEFB9] transition-colors hover:bg-[#BCD1DE] hover:text-[#3E2C1D]"
                >
                  <span>Concept &amp; Sitemap</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#FFF8E2]/20 pt-4 text-xs text-[#BCD1DE]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.domicile}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.email}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Powder Blue Editorial Disclosure Strip (Reference 1 bottom bar) */}
          <div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-[#5E442E] bg-[#BCD1DE] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] text-[#5E442E]">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-xs leading-relaxed text-[#3E2C1D] sm:text-sm">
              <strong>Portfolio Note:</strong> {PROFILE.contentTarget2027}{' '}
              {PROFILE.documentationStatus}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
