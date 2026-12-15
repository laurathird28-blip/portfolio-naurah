import { useState } from 'react';
import { Building2, CalendarDays } from 'lucide-react';
import {
  COMMITTEE_ITEMS,
  ORGANIZATION_ROLES,
  PROFILE,
} from '../data/portfolioData';

export function ExperienceView() {
  const [affiliationFilter, setAffiliationFilter] = useState<string>('Semua');

  const affiliations = [
    'Semua',
    'UKM Assalam',
    'HIPMI PT Darmajaya',
    'UKM DCFC Darmajaya',
    'Darmajaya',
    'Generasi Qurani',
  ];

  const filteredCommittees =
    affiliationFilter === 'Semua'
      ? COMMITTEE_ITEMS
      : COMMITTEE_ITEMS.filter((item) => item.affiliation === affiliationFilter);

  return (
    <section className="relative w-full bg-graph-paper text-[#5E442E]">
      <div className="relative mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] p-6 shadow-sm sm:p-8">
          <p className="font-mono text-xs font-bold text-[#7C5E44]">Rekam Jejak</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#5E442E] sm:text-5xl text-balance">
            Pengalaman Organisasi &amp; Kepanitiaan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E442E]/85">
            Keterlibatan aktif di organisasi kemahasiswaan, komunitas kewirausahaan, perfilman, dan
            kegiatan sosial sepanjang 2025–2026 di {PROFILE.education}.
          </p>
        </div>

        {/* Organization Roles */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#5E442E]">
            Peran Organisasi &amp; Komunitas
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ORGANIZATION_ROLES.map((org, idx) => (
              <div
                key={org.id}
                className={`flex flex-col justify-between rounded-2xl border-2 border-[#5E442E] p-6 shadow-xs ${
                  idx % 2 === 0 ? 'bg-[#FFF8E2]' : 'bg-[#FFEFB9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7C5E44]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#5E442E]">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {org.organization}
                    </span>
                    <span className="font-mono tabular-nums">{org.period}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#5E442E]">
                    {org.role}
                  </h3>
                </div>
                <p className="mt-4 border-t border-[#5E442E]/15 pt-3 text-xs text-[#5E442E]/85">
                  {org.highlightCountLabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Committee Experiences */}
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#5E442E]">
                Daftar Kepanitiaan ({filteredCommittees.length})
              </h2>
              <p className="mt-1 text-xs text-[#7C5E44]">
                Saring berdasarkan organisasi atau penyelenggara acara.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kepanitiaan berdasarkan organisasi"
              className="flex flex-wrap items-center gap-1 rounded-xl border-2 border-[#5E442E] bg-[#FFEFB9] p-1"
            >
              {affiliations.map((aff) => {
                const active = affiliationFilter === aff;
                return (
                  <button
                    key={aff}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAffiliationFilter(aff)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E442E] ${
                      active
                        ? 'bg-[#5E442E] text-[#FFEFB9] shadow-sm'
                        : 'text-[#5E442E] hover:bg-[#FFF8E2]'
                    }`}
                  >
                    {aff}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[#5E442E] bg-[#FFF8E2] shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[#5E442E] bg-[#BCD1DE] text-xs font-bold text-[#3E2C1D]">
                    <th className="px-5 py-3.5 font-mono">No</th>
                    <th className="px-5 py-3.5">Nama Kegiatan</th>
                    <th className="px-5 py-3.5">Divisi / Peran</th>
                    <th className="px-5 py-3.5">Organisasi</th>
                    <th className="px-5 py-3.5 text-right">Tahun</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#5E442E]/15">
                  {filteredCommittees.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FFEFB9]/40">
                      <td className="px-5 py-3.5 font-mono text-xs text-[#7C5E44] tabular-nums">
                        {item.number}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-[#5E442E]">{item.event}</td>
                      <td className="px-5 py-3.5 text-[#5E442E]/90">{item.division}</td>
                      <td className="px-5 py-3.5 text-[#7C5E44]">{item.affiliation}</td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs text-[#5E442E] tabular-nums">
                        <span className="inline-flex items-center justify-end gap-1">
                          <CalendarDays className="h-3.5 w-3.5 text-[#7C5E44]" aria-hidden="true" />
                          {item.year}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Honest Prestasi Disclosure */}
        <div className="rounded-2xl border-2 border-[#5E442E] bg-[#BCD1DE] p-6 shadow-xs">
          <p className="font-mono text-xs font-bold text-[#3E2C1D]">Catatan Prestasi</p>
          <p className="mt-1 text-sm text-[#3E2C1D]">
            {PROFILE.achievementsNote} Bagian ini siap diperbarui begitu sertifikat atau penghargaan
            resmi ditambahkan.
          </p>
        </div>
      </div>
    </section>
  );
}
