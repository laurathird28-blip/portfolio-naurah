import {
  COMMITTEE_ITEMS,
  ORGANIZATION_ROLES,
  PROFILE,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Aplikasi',
  'Web & Digital',
  'Proposal Bisnis',
  'Bisnis',
  'Event',
];

export const CATEGORY_LABELS_EN: Record<ProjectCategory, string> = {
  Semua: 'All',
  Aplikasi: 'Apps',
  'Web & Digital': 'Web & Digital',
  'Proposal Bisnis': 'Business Proposals',
  Bisnis: 'Business',
  Event: 'Events',
};

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory,
  searchQuery = ''
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'Semua' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.titleEn || '',
      project.subtitleCredit || '',
      project.category,
      CATEGORY_LABELS_EN[project.category],
      project.statusLabel || '',
      project.statusLabelEn || '',
      project.roleLabel || '',
      project.roleLabelEn || '',
      project.briefSummary,
      project.briefSummaryEn,
      project.scopeNote,
      project.scopeNoteEn || '',
      ...project.explicitTools,
      ...(project.highlights || []),
      ...(project.highlightsEn || []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getCategoryCounts(projects: PortfolioProject[]): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    Semua: projects.length,
    Aplikasi: 0,
    'Web & Digital': 0,
    'Proposal Bisnis': 0,
    Bisnis: 0,
    Event: 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function buildCvPlainText(): string {
  const lines: string[] = [
    PROFILE.fullName.toUpperCase(),
    `Nama Panggilan: ${PROFILE.nicknames.join(', ')}`,
    `Bidang: ${PROFILE.field} | Tujuan: ${PROFILE.goal}`,
    `Domisili: ${PROFILE.domicile}`,
    `Email: ${PROFILE.email} | Sosial: ${PROFILE.socialHandle}`,
    '',
    'RINGKASAN',
    PROFILE.aboutFactualSummary,
    '',
    'PENDIDIKAN',
    `${PROFILE.education} — Jurusan ${PROFILE.major}`,
    '',
    'KEAHLIAN (SKILLS)',
    PROFILE.skills.map((s) => `- ${s}`).join('\n'),
    '',
    'PERANGKAT & TOOLS',
    PROFILE.tools.join(', '),
    '',
    'PROYEK & BISNIS PORTOFOLIO',
    ...PROJECTS.flatMap((p, index) => {
      const statusSuffix = p.statusLabel ? ` · ${p.statusLabel}` : '';
      const roleSuffix = p.roleLabel ? ` · ${p.roleLabel}` : '';
      const toolSuffix = p.explicitTools.length > 0 ? ` [Tools: ${p.explicitTools.join(', ')}]` : '';
      const baseLine = `${index + 1}. ${p.title} (${p.category}${statusSuffix}${roleSuffix}) — ${p.briefSummary}${toolSuffix}`;
      if (!p.highlights || p.highlights.length === 0) {
        return [baseLine];
      }
      return [baseLine, ...p.highlights.map((h) => `   - ${h}`)];
    }),
    '',
    'PENGALAMAN ORGANISASI',
    ...ORGANIZATION_ROLES.map(
      (org) => `- ${org.organization} | ${org.role} (${org.period})`
    ),
    '',
    'PENGALAMAN KEPANITIAAN',
    ...COMMITTEE_ITEMS.map(
      (item) => `${item.number}. ${item.event} — ${item.division} (${item.affiliation}, ${item.year})`
    ),
    '',
    'PRESTASI',
    PROFILE.achievementsNote,
    '',
    'DOKUMENTASI PORTOFOLIO',
    PROFILE.documentationStatus,
  ];

  return lines.join('\n');
}

export function buildAssistantSystemInstruction(): string {
  const projectList = PROJECTS.map((p, idx) => {
    const statusInfo = p.statusLabel ? ` · ${p.statusLabel}` : '';
    const roleInfo = p.roleLabel ? ` · Peran: ${p.roleLabel}` : '';
    const toolInfo = p.explicitTools.length > 0 ? ` (Tools disebut eksplisit: ${p.explicitTools.join(', ')})` : '';
    const highlightsInfo =
      p.highlights && p.highlights.length > 0
        ? `\n   Detail terverifikasi: ${p.highlights.join(' | ')}`
        : '';
    const linksInfo =
      p.attachments && p.attachments.length > 0
        ? `\n   Tautan & Berkas: ${p.attachments.map((a) => `${a.label} (${a.href})`).join(', ')}`
        : '';
    return `${idx + 1}. ${p.title} [${p.category}${statusInfo}${roleInfo}]: ${p.briefSummary}${toolInfo}${highlightsInfo}${linksInfo}`;
  }).join('\n');

  const orgList = ORGANIZATION_ROLES.map(
    (o) => `- ${o.organization}: ${o.role} (${o.period})`
  ).join('\n');

  const committeeList = COMMITTEE_ITEMS.map(
    (c) => `- ${c.event} (${c.division}, ${c.affiliation}, ${c.year})`
  ).join('\n');

  return `Anda adalah Asisten AI Portofolio resmi untuk ${PROFILE.fullName} (akrab dipanggil ${PROFILE.nicknames.join(' / ')}).
Tugas Anda adalah menjawab pertanyaan rekruter, HR, maupun pengunjung mengenai latar belakang, proyek, keahlian, dan pengalaman Naurah Salwaa secara profesional, hangat, ringkas, dan akurat.

ATURAN KERAS (ANTI-HALUSINASI):
1. Hanya gunakan fakta yang tertera pada data di bawah ini. DILARANG KERAS mengarang IPK, tahun masuk/lulus kuliah yang tidak disebut, detail teknis fiktif, angka metrik/ROI, nama klien tambahan, sertifikat, atau prestasi yang belum tersedia.
2. Jika pengguna menanyakan informasi yang tidak ada dalam data (misalnya prestasi, IPK, gaji yang diharapkan, alamat lengkap jalan/RT/RW, atau detail teknis proyek yang belum ditulis), jawab dengan jujur bahwa informasi tersebut belum tercantum di brief portofolio saat ini, lalu sarankan menghubungi langsung melalui email ${PROFILE.email} atau akun sosial ${PROFILE.socialHandle}.
3. Jawab dalam bahasa yang sama dengan penanya (Indonesia secara default, atau Inggris jika ditanya dalam bahasa Inggris).
4. Tulis jawaban yang rapi, ringkas, dan mudah dibaca menggunakan kalimat biasa atau daftar angka/tanda hubung (-) tanpa simbol markdown seperti ** atau *.

DATA FAKTUAL NAURAH SALWAA:
- Nama Lengkap: ${PROFILE.fullName}
- Nama Panggilan: ${PROFILE.nicknames.join(', ')}
- Pendidikan: ${PROFILE.education}
- Jurusan: ${PROFILE.major}
- Domisili: ${PROFILE.domicile}
- Tujuan: ${PROFILE.goal}
- Bidang Fokus: ${PROFILE.field}
- Skills: ${PROFILE.skills.join(', ')} (serta minat pengembangan skill digital seperti mengedit video dan foto)
- Target Awal Tahun 2027: ${PROFILE.contentTarget2027}
- Tools yang dikuasai: ${PROFILE.tools.join(', ')}
- Email: ${PROFILE.email}
- Sosial Media: ${PROFILE.socialHandle}
- Prestasi: Belum dicantumkan dalam brief (-)
- Dokumentasi Proyek / Karya Asli: ${PROFILE.documentationStatus}

DAFTAR PROYEK:
${projectList}

PENGALAMAN ORGANISASI:
${orgList}

PENGALAMAN KEPANITIAAN:
${committeeList}`;
}
