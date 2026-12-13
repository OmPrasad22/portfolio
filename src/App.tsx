import React, { useState, useEffect, useMemo, useRef, useId } from 'react';
import {
  Terminal,
  Cloud,
  Server,
  ShieldCheck,
  Activity,
  Database,
  Network,
  GitBranch,
  Headphones,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Calendar,
  Award,
  GraduationCap,
  ChevronUp,
  Menu,
  X,
  Search,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  FileCode2,
  Layers,
  Cpu,
  ArrowUpRight,
  Lock,
  Eye,
  Sun,
  Moon
} from 'lucide-react';

// ============================================================================
// 1. STRICT TYPESCRIPT SCHEMAS (Aligned with .pages.yml & public/data/*.json)
// ============================================================================

export type ThemeMode = 'dark' | 'light';

export type SkillCategory =
  | 'Operating Systems'
  | 'Cloud Platforms'
  | 'DevOps Tools'
  | 'Automation & Scripting'
  | 'Monitoring & Logging'
  | 'Databases'
  | 'Networking'
  | 'Version Control'
  | 'Application Support';

export interface ProfileMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  designation: string;
  rotatingRoles: string[];
  introduction: string;
  aboutExtended: string;
  availabilityStatus: string;
  location: string;
  yearsExperience: string;
  metrics: ProfileMetric[];
  profileImage: string;
  resume: string;
  resumeFilename: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  proficiency?: number;
  yearsOfExperience?: number;
  order: number;
  visible: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  location: string;
  companyLogo: string;
  summary?: string;
  responsibilities: string[];
  keyContributions: string[];
  technologies: string[];
  order: number;
  visible: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  thumbnail: string;
  shortDescription: string;
  detailedDescription: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveUrl?: string;
  category: string;
  featured: boolean;
  order: number;
  visible: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  badgeImage: string;
  description: string;
  credentialId?: string;
  verificationUrl?: string;
  order: number;
  visible: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  startYear: string;
  graduationYear: string;
  grade: string;
  description?: string;
  institutionLogo?: string;
  order: number;
  visible: boolean;
}

export interface SocialLinksData {
  email: string;
  linkedin: string;
  github: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface WebsiteSettingsData {
  siteTitle: string;
  siteDescription: string;
  brandLogoText: string;
  favicon?: string;
  ogImage?: string;
  navigation?: NavItemConfig[];
  sectionVisibility?: {
    skills: boolean;
    experience: boolean;
    projects: boolean;
    achievements: boolean;
    education: boolean;
  };
  footerSummary: string;
  footerCtaTitle?: string;
  footerCtaSubtitle?: string;
  copyrightText: string;
  cmsRepoUrl?: string;
  cmsDashboardUrl?: string;
  dataVersion: string;
}

export interface PortfolioBundle {
  profile: ProfileData;
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
  socialLinks: SocialLinksData;
  settings: WebsiteSettingsData;
}

// ============================================================================
// 2. EMPTY SCHEMA DEFAULTS (Populated from public/data/*.json)
// ============================================================================

const EMPTY_PORTFOLIO_BUNDLE: PortfolioBundle = {
  profile: {
    name: '',
    designation: '',
    rotatingRoles: [],
    introduction: '',
    aboutExtended: '',
    availabilityStatus: '',
    location: '',
    yearsExperience: '',
    metrics: [],
    profileImage: '/assets/profile/profile.webp',
    resume: '/documents/resume.pdf',
    resumeFilename: 'Om_Prasad_Resume.pdf'
  },
  skills: [],
  experience: [],
  projects: [],
  achievements: [],
  education: [],
  socialLinks: {
    email: '',
    linkedin: '',
    github: ''
  },
  settings: {
    siteTitle: '',
    siteDescription: '',
    brandLogoText: '',
    favicon: '',
    ogImage: '',
    navigation: [],
    sectionVisibility: {
      skills: true,
      experience: true,
      projects: true,
      achievements: true,
      education: true
    },
    footerSummary: '',
    footerCtaTitle: '',
    footerCtaSubtitle: '',
    copyrightText: '',
    cmsRepoUrl: '',
    cmsDashboardUrl: '',
    dataVersion: ''
  }
};

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  } catch {
    // Ignore storage/matchMedia errors in restricted contexts
  }
  return 'dark';
}

function getInitials(name: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'OP';
  return parts
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

// ============================================================================
// 3. RUNTIME VALIDATION & DATA LOADER (public/data/*.json)
// ============================================================================

function resolveRepositoryAssetPath(path: string, version?: string): string {
  if (!path) return '';
  if (/^(https?:|mailto:|data:|blob:)/i.test(path)) return path;

  let base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';

  if (typeof window !== 'undefined') {
    const baseEl = document.querySelector('base');
    const customWindowBase = (window as unknown as { __BASE_URL__?: string }).__BASE_URL__;
    if (baseEl?.getAttribute('href')) {
      base = baseEl.getAttribute('href') || base;
    } else if (customWindowBase) {
      base = customWindowBase;
    }
  }

  const normalizedBase = base === '/' ? '' : base.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullPath = `${normalizedBase}${normalizedPath}`;

  return version ? `${fullPath}?v=${encodeURIComponent(version)}` : fullPath;
}

function normalizePortfolioData(raw: Partial<PortfolioBundle>): PortfolioBundle {
  const fallback = EMPTY_PORTFOLIO_BUNDLE;
  const safeSort = <T extends { order?: number; visible?: boolean }>(items: T[]): T[] =>
    [...(items || [])]
      .filter((item) => item && item.visible !== false)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  const mergedProfile: ProfileData = {
    ...fallback.profile,
    ...(raw.profile || {}),
    metrics: Array.isArray(raw.profile?.metrics) ? raw.profile.metrics : fallback.profile.metrics,
    rotatingRoles: Array.isArray(raw.profile?.rotatingRoles)
      ? raw.profile.rotatingRoles
      : fallback.profile.rotatingRoles
  };

  const mergedSettings: WebsiteSettingsData = {
    ...fallback.settings,
    ...(raw.settings || {}),
    sectionVisibility: {
      ...fallback.settings.sectionVisibility!,
      ...(raw.settings?.sectionVisibility || {})
    },
    navigation: Array.isArray(raw.settings?.navigation)
      ? raw.settings.navigation.filter((n) => n.visible !== false)
      : fallback.settings.navigation!
  };

  return {
    profile: mergedProfile,
    skills: safeSort(raw.skills || fallback.skills),
    experience: safeSort(raw.experience || fallback.experience),
    projects: safeSort(raw.projects || fallback.projects),
    achievements: safeSort(raw.achievements || fallback.achievements),
    education: safeSort(raw.education || fallback.education),
    socialLinks: {
      email: raw.socialLinks?.email || fallback.socialLinks.email,
      linkedin: raw.socialLinks?.linkedin || fallback.socialLinks.linkedin,
      github: raw.socialLinks?.github || fallback.socialLinks.github
    },
    settings: mergedSettings
  };
}

async function loadCentralizedPortfolioData(): Promise<{
  data: PortfolioBundle;
  sourceMode: 'github-pages-json' | 'empty-json-schema';
}> {
  const endpoints = [
    'profile.json',
    'skills.json',
    'experience.json',
    'projects.json',
    'achievements.json',
    'education.json',
    'social-links.json',
    'website-settings.json'
  ];

  let version = '';
  try {
    const settingsProbe = await fetch(resolveRepositoryAssetPath('/data/website-settings.json'), {
      headers: { Accept: 'application/json' }
    });
    if (settingsProbe.ok) {
      const parsedSettings = await settingsProbe.json();
      if (parsedSettings?.dataVersion) {
        version = String(parsedSettings.dataVersion);
      }
    }
  } catch {
    // Proceed without version query param
  }

  try {
    const responses = await Promise.all(
      endpoints.map((file) =>
        fetch(resolveRepositoryAssetPath(`/data/${file}`, version || undefined), {
          headers: { Accept: 'application/json' }
        })
      )
    );

    if (responses.every((res) => res.ok && res.headers.get('content-type')?.includes('application/json'))) {
      const [
        profile,
        skillsJson,
        experienceJson,
        projectsJson,
        achievementsJson,
        educationJson,
        socialLinks,
        settings
      ] = await Promise.all(responses.map((r) => r.json()));

      const hydrated: Partial<PortfolioBundle> = {
        profile,
        skills: Array.isArray(skillsJson) ? skillsJson : skillsJson?.items || [],
        experience: Array.isArray(experienceJson) ? experienceJson : experienceJson?.items || [],
        projects: Array.isArray(projectsJson) ? projectsJson : projectsJson?.items || [],
        achievements: Array.isArray(achievementsJson)
          ? achievementsJson
          : achievementsJson?.items || [],
        education: Array.isArray(educationJson) ? educationJson : educationJson?.items || [],
        socialLinks,
        settings: {
          ...(settings || {}),
          dataVersion: settings?.dataVersion || version
        }
      };

      return {
        data: normalizePortfolioData(hydrated),
        sourceMode: 'github-pages-json'
      };
    }
  } catch {
    // Falls back to empty schema when JSON endpoints are unreachable
  }

  return {
    data: normalizePortfolioData(EMPTY_PORTFOLIO_BUNDLE),
    sourceMode: 'empty-json-schema'
  };
}

// ============================================================================
// 4. CV DOWNLOADER (public/documents/resume.pdf with programmatic fallback)
// ============================================================================

async function triggerResumePdfDownload(bundle: PortfolioBundle, onStatus?: (msg: string) => void) {
  const { profile, experience, skills, achievements, education, socialLinks, settings } = bundle;
  const filename = profile.resumeFilename || 'Om_Prasad_Resume.pdf';

  if (profile.resume) {
    try {
      const resolvedUrl = resolveRepositoryAssetPath(profile.resume, settings.dataVersion);
      const res = await fetch(resolvedUrl);
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/pdf')) {
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
        if (onStatus) onStatus(`Downloaded ${filename}`);
        return;
      }
    } catch {
      // Fallback to programmatic PDF generation if static PDF is not reachable
    }
  }

  const sanitizePdfText = (str: string) =>
    str
      .replace(/[^\x20-\x7E]/g, '-')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const lines: { text: string; size: number; bold?: boolean; gap?: number }[] = [
    { text: (profile.name || 'PORTFOLIO').toUpperCase(), size: 18, bold: true, gap: 22 },
    { text: `${profile.designation} | ${profile.location}`, size: 10.5, bold: true, gap: 15 },
    {
      text: `Email: ${socialLinks.email} | LinkedIn: ${socialLinks.linkedin} | GitHub: ${socialLinks.github}`,
      size: 8.5,
      gap: 20
    },
    { text: 'EXECUTIVE SUMMARY', size: 11, bold: true, gap: 14 },
    { text: profile.introduction, size: 9.5, gap: 13 },
    { text: profile.aboutExtended, size: 9.5, gap: 20 },
    { text: 'WORK EXPERIENCE', size: 11, bold: true, gap: 14 },
    ...experience.flatMap((exp) => [
      {
        text: `${exp.role} — ${exp.company} (${exp.startDate} to ${exp.endDate})`,
        size: 10,
        bold: true,
        gap: 13
      },
      ...exp.keyContributions.map((c) => ({
        text: `  - ${c}`,
        size: 9,
        gap: 12
      })),
      { text: '', size: 6, gap: 6 }
    ]),
    { text: 'TECHNICAL SKILLS', size: 11, bold: true, gap: 14 },
    {
      text: skills.map((s) => s.name).join(', '),
      size: 9,
      gap: 18
    },
    { text: 'CERTIFICATIONS & ACHIEVEMENTS', size: 11, bold: true, gap: 14 },
    ...achievements.map((a) => ({
      text: `• ${a.title} — ${a.organization} (${a.date})`,
      size: 9,
      gap: 13
    })),
    { text: '', size: 8, gap: 10 },
    { text: 'EDUCATION', size: 11, bold: true, gap: 14 },
    ...education.map((e) => ({
      text: `• ${e.degree}, ${e.institution} (${e.startYear}-${e.graduationYear}) — ${e.grade}`,
      size: 9,
      gap: 13
    }))
  ];

  const wrappedOps: string[] = ['BT'];
  let y = 755;

  for (const item of lines) {
    if (!item.text) {
      y -= item.gap || 10;
      continue;
    }
    const words = item.text.split(' ');
    const chunks: string[] = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > 88) {
        chunks.push(current.trim());
        current = w;
      } else {
        current = `${current} ${w}`.trim();
      }
    }
    if (current) chunks.push(current);

    for (const chunk of chunks) {
      if (y < 52) break;
      const fontRef = item.bold ? '/F2' : '/F1';
      wrappedOps.push(`${fontRef} ${item.size} Tf`);
      wrappedOps.push(`1 0 0 1 46 ${y} Tm`);
      wrappedOps.push(`(${sanitizePdfText(chunk)}) Tj`);
      y -= item.gap || 13;
    }
  }
  wrappedOps.push('ET');

  const encoder = new TextEncoder();
  const contentStream = wrappedOps.join('\n');
  const contentBytes = encoder.encode(contentStream);

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  ];

  const headerBytes = encoder.encode('%PDF-1.4\n');
  const offsets: number[] = [0];
  let byteCursor = headerBytes.length;

  for (const obj of objects) {
    offsets.push(byteCursor);
    byteCursor += encoder.encode(obj).length;
  }

  const xrefStart = byteCursor;
  const xrefPart =
    `xref\n0 ${objects.length + 1}\n` +
    '0000000000 65535 f \n' +
    offsets
      .slice(1)
      .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
      .join('') +
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const pdfParts: BlobPart[] = [headerBytes, ...objects.map((o) => encoder.encode(o)), encoder.encode(xrefPart)];
  const blob = new Blob(pdfParts, { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);

  if (onStatus) {
    onStatus(`Downloaded ${filename}`);
  }
}

// ============================================================================
// 5. BRAND LOGO BADGE & THEME TOGGLE BUTTON
// ============================================================================

const BrandLogoMark: React.FC<{
  name: string;
  profileImage?: string;
  dataVersion?: string;
  sizeClass: string;
  innerRadiusClass: string;
  textSizeClass: string;
}> = ({ name, profileImage, dataVersion, sizeClass, innerRadiusClass, textSizeClass }) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const src = resolveRepositoryAssetPath(
    profileImage || '/assets/profile/profile.webp',
    dataVersion
  );

  useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);

    if (!src) return;
    const el = imgRef.current;
    if (el && el.complete) {
      if (el.naturalWidth > 0) {
        setImgLoaded(true);
      } else {
        setImgFailed(true);
      }
    }
  }, [src]);

  const showPhoto = Boolean(src) && !imgFailed;
  const displayPhoto = showPhoto && imgLoaded;

  return (
    <div
      className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#5B8CFF] to-[#8B7CFF] p-[1px] shadow-md shadow-[#5B8CFF]/20 shrink-0`}
    >
      <div
        className={`relative w-full h-full ${innerRadiusClass} bg-white dark:bg-[#080B12] flex items-center justify-center overflow-hidden`}
      >
        {showPhoto && (
          <img
            key={src}
            ref={imgRef}
            src={src}
            alt={`${name || 'OP'} logo`}
            onLoad={() => {
              setImgFailed(false);
              setImgLoaded(true);
            }}
            onError={() => {
              setImgFailed(true);
              setImgLoaded(false);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
              displayPhoto ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        )}
        {!displayPhoto && (
          <span
            className={`font-mono font-bold leading-none whitespace-nowrap ${textSizeClass} text-slate-900 dark:text-[#F1F5F9]`}
          >
            {getInitials(name)}
          </span>
        )}
      </div>
    </div>
  );
};

const ThemeToggleButton: React.FC<{
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
}> = ({ theme, onToggle, compact = false }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] text-slate-700 dark:text-[#F1F5F9] hover:border-[#5B8CFF]/60 hover:bg-slate-100 dark:hover:bg-[#192235] transition-all duration-200 shadow-sm cursor-pointer ${
        compact ? 'p-2.5' : 'px-3 py-2.5 text-xs font-medium'
      }`}
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4 text-amber-400" />
          {!compact && <span>Light</span>}
        </>
      ) : (
        <>
          <Moon className="w-4 h-4 text-[#5B8CFF]" />
          {!compact && <span>Dark</span>}
        </>
      )}
    </button>
  );
};

// ============================================================================
// 6. PERMITTED SOCIAL ICONS COMPONENT (EMAIL, LINKEDIN, GITHUB)
// ============================================================================

const HeaderAnimatedLogo: React.FC<{
  name: string;
  profileImage?: string;
  dataVersion?: string;
}> = ({ name, profileImage, dataVersion }) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [showMonogram, setShowMonogram] = useState(false);
  const [hoverFlip, setHoverFlip] = useState(false);

  const src = resolveRepositoryAssetPath(
    profileImage || '/assets/profile/profile.webp',
    dataVersion
  );

  useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);
    setShowMonogram(false);
    setHoverFlip(false);

    if (!src) return;
    const el = imgRef.current;
    if (el && el.complete) {
      if (el.naturalWidth > 0) {
        setImgLoaded(true);
      } else {
        setImgFailed(true);
      }
    }
  }, [src]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setShowMonogram(false);
      return;
    }

    let returnTimerId: ReturnType<typeof setTimeout> | null = null;
    let isCancelled = false;

    const cycleIntervalId = setInterval(() => {
      if (isCancelled) return;
      setShowMonogram(true);

      if (returnTimerId) clearTimeout(returnTimerId);
      returnTimerId = setTimeout(() => {
        if (!isCancelled) {
          setShowMonogram(false);
        }
      }, 2000);
    }, 4000);

    return () => {
      isCancelled = true;
      clearInterval(cycleIntervalId);
      if (returnTimerId) clearTimeout(returnTimerId);
    };
  }, [src]);

  const canShowPhoto = Boolean(src) && !imgFailed && imgLoaded;
  const initials = getInitials(name);
  const isFlippedToOp = hoverFlip || showMonogram || !canShowPhoto;

  return (
    <span
      onMouseEnter={() => setHoverFlip(true)}
      onMouseLeave={() => setHoverFlip(false)}
      style={{ perspective: '600px' }}
      className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5B8CFF] to-[#8B7CFF] p-[1px] shadow-md shadow-[#5B8CFF]/20 shrink-0 inline-block"
    >
      <span
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlippedToOp ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
        className="relative block w-full h-full rounded-[11px] bg-white dark:bg-[#080B12] transition-transform duration-500 motion-reduce:transition-none"
      >
        <span
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[11px]"
        >
          {src && (
            <img
              key={src}
              ref={imgRef}
              src={src}
              alt={`${name || 'OP'} logo`}
              onLoad={() => {
                setImgFailed(false);
                setImgLoaded(true);
              }}
              onError={() => {
                setImgFailed(true);
                setImgLoaded(false);
              }}
              className={`w-full h-full object-cover transition-all duration-500 ease-out motion-reduce:transition-none ${
                canShowPhoto ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
              }`}
            />
          )}
          {!canShowPhoto && (
            <span className="font-mono font-bold text-sm text-slate-900 dark:text-[#F1F5F9]">
              {initials}
            </span>
          )}
        </span>

        <span
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
          className="absolute inset-0 flex items-center justify-center font-mono font-bold text-sm text-slate-900 dark:text-[#F1F5F9] rounded-[11px] bg-white dark:bg-[#080B12]"
        >
          {initials}
        </span>
      </span>
    </span>
  );
};

const PermittedSocialIcons: React.FC<{
  socialLinks: SocialLinksData;
  size?: 'sm' | 'md';
  showLabels?: boolean;
}> = ({ socialLinks, size = 'md', showLabels = false }) => {
  const iconDim = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const btnPadding = showLabels ? 'px-3.5 py-2.5 gap-2.5' : 'p-2.5';

  return (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Contact and social profiles">
      {socialLinks.email && (
        <a
          href={`mailto:${socialLinks.email}`}
          target= "_blank"
          aria-label={`Send email to ${socialLinks.email}`}
          className={`group inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826]/90 text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-[#5B8CFF]/60 hover:bg-slate-100 dark:hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
        >
          <Mail className={`${iconDim} text-[#5B8CFF] transition-transform duration-200 group-hover:scale-110`} />
          {showLabels && (
            <span className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">Email</span>
          )}
        </a>
      )}

      {socialLinks.linkedin && (
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open LinkedIn profile in new tab"
          className={`group inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826]/90 text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-[#5B8CFF]/60 hover:bg-slate-100 dark:hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
        >
          <svg
            className={`${iconDim} fill-current text-[#5B8CFF] transition-transform duration-200 group-hover:scale-110`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
          </svg>
          {showLabels && (
            <span className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">LinkedIn</span>
          )}
        </a>
      )}

      {socialLinks.github && (
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub profile in new tab"
          className={`group inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826]/90 text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-[#8B7CFF]/60 hover:bg-slate-100 dark:hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
        >
          <svg
            className={`${iconDim} fill-current text-slate-900 dark:text-[#F1F5F9] transition-transform duration-200 group-hover:scale-110`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
          {showLabels && (
            <span className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">GitHub</span>
          )}
        </a>
      )}
    </div>
  );
};

// ============================================================================
// 7. PROFILE CARD & ARCHITECTURE ILLUSTRATIONS
// ============================================================================

const ProfileArchitectureIllustration: React.FC<{
  name: string;
  profileImage?: string;
  dataVersion?: string;
  theme: ThemeMode;
}> = ({ name, profileImage, dataVersion, theme }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const svgUid = useId().replace(/:/g, '');

  useEffect(() => {
    setImgFailed(false);
  }, [profileImage, dataVersion]);

  const resolvedPhotoUrl = profileImage
    ? resolveRepositoryAssetPath(profileImage, dataVersion)
    : '';
  const showRealPhoto = Boolean(resolvedPhotoUrl) && !imgFailed;

  const isLight = theme === 'light';
  const nodeGradId = `node-grad-${svgUid}`;
  const coreGlowId = `core-glow-${svgUid}`;
  const microGridId = `micro-grid-${svgUid}`;

  return (
    <div className="relative w-full max-w-[380px] mx-auto select-none">
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#5B8CFF]/20 via-[#8B7CFF]/15 to-transparent blur-2xl pointer-events-none" />
      <div className="relative rounded-2xl border border-slate-200 dark:border-[#263247] bg-white/95 dark:bg-[#121826]/90 backdrop-blur-xl p-5 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200 dark:border-[#263247]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5B8CFF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B7CFF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-[#263247]" />
          </div>
          <span className="font-mono text-[11px] text-slate-600 dark:text-[#94A3B8] tracking-wider uppercase">
            prod-eks-ap-south-1
          </span>
        </div>

        {showRealPhoto ? (
          <div className="relative rounded-xl bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-[#192235] dark:via-[#121826] dark:to-[#080B12] border border-slate-200/80 dark:border-[#263247]/80 overflow-hidden aspect-[4/3]">
            <img
              src={resolvedPhotoUrl}
              alt={`${name} — Profile Photograph`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent flex items-center justify-between">
              <span className="font-mono text-[10px] text-white px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700">
                {name}
              </span>
              <span className="font-mono text-[10px] text-emerald-300 px-2 py-1 rounded-md bg-slate-900/90 border border-slate-700">
                99.99% SLA
              </span>
            </div>
          </div>
        ) : (
          <svg
            viewBox="0 0 340 245"
            className="w-full h-auto rounded-xl bg-slate-50 dark:bg-[#080B12] border border-slate-200 dark:border-[#263247]/80"
            role="img"
            aria-label={`${name} Cloud & SRE Infrastructure Avatar`}
          >
            <defs>
              <linearGradient id={nodeGradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5B8CFF" />
                <stop offset="100%" stopColor="#8B7CFF" />
              </linearGradient>
              <radialGradient id={coreGlowId} cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#5B8CFF" stopOpacity={isLight ? '0.18' : '0.32'} />
                <stop offset="100%" stopColor={isLight ? '#F8FAFC' : '#080B12'} stopOpacity="0" />
              </radialGradient>
              <pattern id={microGridId} width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke={isLight ? '#E2E8F0' : '#192235'}
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>

            <rect width="340" height="245" fill={`url(#${microGridId})`} />
            <circle cx="170" cy="112" r="95" fill={`url(#${coreGlowId})`} />
            <circle
              cx="170"
              cy="112"
              r="82"
              fill="none"
              stroke={isLight ? '#CBD5E1' : '#263247'}
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle cx="170" cy="112" r="58" fill="none" stroke="#5B8CFF" strokeOpacity="0.35" strokeWidth="1" />
            <circle
              cx="170"
              cy="112"
              r="44"
              fill={isLight ? '#FFFFFF' : '#121826'}
              stroke={`url(#${nodeGradId})`}
              strokeWidth="2"
            />
            <circle
              cx="170"
              cy="97"
              r="14"
              fill={isLight ? '#EFF6FF' : '#192235'}
              stroke="#5B8CFF"
              strokeWidth="1.6"
            />
            <path
              d="M 143 139 C 145 121, 195 121, 197 139"
              fill={isLight ? '#F5F3FF' : '#192235'}
              stroke="#8B7CFF"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <rect
              x="24"
              y="208"
              width="292"
              height="22"
              rx="6"
              fill={isLight ? '#FFFFFF' : '#121826'}
              stroke={isLight ? '#CBD5E1' : '#263247'}
            />
            <circle cx="38" cy="219" r="3.5" fill={isLight ? '#059669' : '#34D399'} />
            <text
              x="48"
              y="222"
              fill={isLight ? '#475569' : '#94A3B8'}
              fontSize="9"
              fontFamily="monospace"
            >
              SLO STATUS: HEALTHY · 0 ACTIVE P1 INCIDENTS
            </text>
          </svg>
        )}

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-mono text-slate-600 dark:text-[#94A3B8] truncate max-w-[230px]">
            ASSET: {profileImage || '/assets/profile/profile.webp'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            Verified Build
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectArchitectureThumbnail: React.FC<{
  variant: string;
  title: string;
  theme: ThemeMode;
}> = ({ variant, title, theme }) => {
  const svgUid = useId().replace(/:/g, '');
  const palettes: Record<string, { primary: string; secondary: string; badge: string }> = {
    aegis: { primary: '#5B8CFF', secondary: '#8B7CFF', badge: 'SELF-HEALING K8S' },
    terragrid: { primary: '#8B7CFF', secondary: '#5B8CFF', badge: 'MULTI-AZ IAC' },
    pulseslo: { primary: '#5B8CFF', secondary: '#0284C7', badge: 'BURN-RATE SLO' }
  };

  const paletteTheme = palettes[variant] || palettes.aegis;
  const isLight = theme === 'light';
  const gridId = `proj-grid-${variant}-${svgUid}`;
  const gradId = `proj-grad-${variant}-${svgUid}`;

  const boxFill = isLight ? '#FFFFFF' : '#121826';
  const subBoxFill = isLight ? '#F1F5F9' : '#192235';
  const strokeMuted = isLight ? '#CBD5E1' : '#263247';
  const textPrimary = isLight ? '#0F172A' : '#F1F5F9';
  const textSecondary = isLight ? '#475569' : '#94A3B8';

  return (
    <div className="relative w-full aspect-[16/9] bg-slate-50 dark:bg-[#080B12] border-b border-slate-200 dark:border-[#263247] overflow-hidden">
      <svg
        viewBox="0 0 400 225"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={isLight ? '#E2E8F0' : '#192235'}
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={paletteTheme.primary} stopOpacity={isLight ? '0.14' : '0.28'} />
            <stop offset="100%" stopColor={paletteTheme.secondary} stopOpacity={isLight ? '0.03' : '0.06'} />
          </linearGradient>
        </defs>

        <rect width="400" height="225" fill={`url(#${gridId})`} />
        <rect width="400" height="225" fill={`url(#${gradId})`} />

        <g stroke={strokeMuted} strokeWidth="1.5" fill="none">
          <path d="M 85 112 L 165 72 L 245 112 L 320 82" />
          <path d="M 85 112 L 165 152 L 245 112 L 320 144" />
        </g>

        <rect x="35" y="92" width="64" height="40" rx="8" fill={boxFill} stroke={paletteTheme.primary} strokeWidth="1.5" />
        <text x="67" y="116" textAnchor="middle" fill={textPrimary} fontSize="10" fontFamily="monospace">
          INGRESS
        </text>

        <rect x="135" y="50" width="72" height="40" rx="8" fill={boxFill} stroke={strokeMuted} strokeWidth="1.5" />
        <text x="171" y="74" textAnchor="middle" fill={textSecondary} fontSize="10" fontFamily="monospace">
          CONTROL
        </text>

        <rect x="135" y="134" width="72" height="40" rx="8" fill={boxFill} stroke={strokeMuted} strokeWidth="1.5" />
        <text x="171" y="158" textAnchor="middle" fill={textSecondary} fontSize="10" fontFamily="monospace">
          WORKERS
        </text>

        <circle cx="245" cy="112" r="24" fill={subBoxFill} stroke={paletteTheme.secondary} strokeWidth="2" />
        <circle cx="245" cy="112" r="8" fill={paletteTheme.primary} />

        <rect x="304" y="64" width="62" height="32" rx="7" fill={boxFill} stroke={strokeMuted} />
        <text x="335" y="84" textAnchor="middle" fill={textPrimary} fontSize="9.5" fontFamily="monospace">
          METRICS
        </text>

        <rect x="304" y="128" width="62" height="32" rx="7" fill={boxFill} stroke={strokeMuted} />
        <text x="335" y="148" textAnchor="middle" fill={textPrimary} fontSize="9.5" fontFamily="monospace">
          STATE
        </text>

        <rect x="16" y="14" width="136" height="22" rx="6" fill={boxFill} stroke={strokeMuted} />
        <text
          x="84"
          y="28"
          textAnchor="middle"
          fill={isLight ? '#2563EB' : paletteTheme.primary}
          fontSize="9.5"
          fontFamily="monospace"
          fontWeight="bold"
        >
          {paletteTheme.badge}
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// 8. PAGES CMS CONFIG REFERENCE (Matches .pages.yml at Repository Root)
// ============================================================================

const PAGES_CMS_YAML = `# .pages.yml — GitHub-Backed Pages CMS Configuration
media:
  - name: profile_assets
    label: Profile & Brand Images
    input: public/assets/profile
    output: /assets/profile
  - name: project_assets
    label: Project Thumbnails
    input: public/assets/projects
    output: /assets/projects
  - name: certificate_assets
    label: Certificates & Badges
    input: public/assets/certificates
    output: /assets/certificates
  - name: company_assets
    label: Company Logos
    input: public/assets/companies
    output: /assets/companies
  - name: documents
    label: Resume & PDF Documents
    input: public/documents
    output: /documents

content:
  - name: profile
    label: 1. Profile & Hero Section
    type: file
    path: public/data/profile.json
    fields:
      - { name: name, label: Full Name, type: string, required: true }
      - { name: designation, label: Primary Designation, type: string, required: true }
      - { name: rotatingRoles, label: Rotating Hero Roles, type: string, list: true }
      - { name: introduction, label: Hero Introduction, type: text, required: true }
      - { name: aboutExtended, label: Extended Bio, type: text }
      - { name: availabilityStatus, label: Availability Banner, type: string }
      - { name: location, label: Location, type: string }
      - { name: yearsExperience, label: Years of Experience, type: string }
      - { name: profileImage, label: Profile Image, type: image, options: { media: profile_assets } }
      - { name: resume, label: Latest CV PDF, type: file, options: { media: documents } }
      - { name: resumeFilename, label: Download Filename, type: string }

  - name: skills
    label: 2. Technical Skills
    type: file
    path: public/data/skills.json
    fields:
      - name: items
        label: Skills List
        type: object
        list: true
        fields:
          - { name: id, label: Unique ID, type: string, required: true }
          - { name: name, label: Skill Name, type: string, required: true }
          - name: category
            label: Category
            type: select
            options:
              values:
                - Operating Systems
                - Cloud Platforms
                - DevOps Tools
                - Automation & Scripting
                - Monitoring & Logging
                - Databases
                - Networking
                - Version Control
                - Application Support
          - { name: icon, label: Icon Key, type: string }
          - { name: proficiency, label: Proficiency % (Optional), type: number }
          - { name: yearsOfExperience, label: Years (Optional), type: number }
          - { name: order, label: Display Order, type: number, default: 1 }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: experience
    label: 3. Work Experience
    type: file
    path: public/data/experience.json
    fields:
      - name: items
        label: Experience Entries
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: company, label: Company Name, type: string, required: true }
          - { name: role, label: Job Title, type: string, required: true }
          - { name: employmentType, label: Employment Type, type: string }
          - { name: startDate, label: Start Date (YYYY-MM), type: string }
          - { name: endDate, label: End Date or Present, type: string }
          - { name: location, label: Location, type: string }
          - { name: companyLogo, label: Company Logo, type: image, options: { media: company_assets } }
          - { name: responsibilities, label: Responsibilities, type: text, list: true }
          - { name: keyContributions, label: Key Contributions, type: text, list: true }
          - { name: technologies, label: Technologies, type: string, list: true }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: projects
    label: 4. Projects Showcase
    type: file
    path: public/data/projects.json
    fields:
      - name: items
        label: Projects
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: title, label: Project Title, type: string, required: true }
          - { name: thumbnail, label: Thumbnail Image, type: image, options: { media: project_assets } }
          - { name: shortDescription, label: Short Description, type: text }
          - { name: detailedDescription, label: Detailed Description, type: text }
          - { name: technologies, label: Technologies Used, type: string, list: true }
          - { name: keyFeatures, label: Key Features, type: string, list: true }
          - { name: githubUrl, label: GitHub URL, type: string }
          - { name: liveUrl, label: Live Demo URL, type: string }
          - { name: category, label: Category, type: string }
          - { name: featured, label: Featured Project, type: boolean, default: false }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: achievements
    label: 5. Achievements & Certifications
    type: file
    path: public/data/achievements.json
    fields:
      - name: items
        label: Achievements
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: title, label: Achievement Title, type: string, required: true }
          - { name: organization, label: Issuing Organization, type: string }
          - { name: date, label: Issue Date, type: string }
          - { name: badgeImage, label: Badge Image, type: image, options: { media: certificate_assets } }
          - { name: description, label: Description, type: text }
          - { name: verificationUrl, label: Verification URL, type: string }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: education
    label: 6. Education
    type: file
    path: public/data/education.json
    fields:
      - name: items
        label: Education Entries
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: degree, label: Degree / Qualification, type: string, required: true }
          - { name: institution, label: Institution Name, type: string }
          - { name: university, label: University Name, type: string }
          - { name: startYear, label: Start Year, type: string }
          - { name: graduationYear, label: Graduation Year, type: string }
          - { name: grade, label: CGPA / Percentage, type: string }
          - { name: description, label: Description, type: text }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: social_links
    label: 7. Social & Contact Links (Only 3 Permitted)
    type: file
    path: public/data/social-links.json
    fields:
      - { name: email, label: Email Address, type: string, required: true }
      - { name: linkedin, label: LinkedIn URL, type: string, required: true }
      - { name: github, label: GitHub URL, type: string, required: true }

  - name: website_settings
    label: 8. Website & Footer Settings
    type: file
    path: public/data/website-settings.json
    fields:
      - { name: siteTitle, label: Website Title, type: string }
      - { name: siteDescription, label: SEO Description, type: text }
      - { name: brandLogoText, label: Brand Logo Text, type: string }
      - { name: footerSummary, label: Footer Summary, type: text }
      - { name: copyrightText, label: Footer Copyright, type: string }
      - { name: dataVersion, label: Cache-Bust Asset Version, type: string }

settings:
  content:
    merge: true`;

const CmsArchitectureModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  bundle: PortfolioBundle;
  sourceMode: string;
}> = ({ isOpen, onClose, bundle, sourceMode }) => {
  const [activeTab, setActiveTab] = useState<'workflow' | 'pages-yml' | 'json'>('workflow');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 dark:bg-[#080B12]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-blueprint-title"
    >
      <div className="relative w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#0D111B] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#121826]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#5B8CFF]/15 border border-[#5B8CFF]/30 text-[#5B8CFF]">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="cms-blueprint-title"
                className="text-base sm:text-lg font-semibold text-slate-900 dark:text-[#F1F5F9]"
              >
                Pages CMS (.pages.yml) & Static JSON Architecture
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Commits directly to public/data/*.json, public/assets/*, and public/documents/*
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CMS Blueprint Modal"
            className="p-2 rounded-xl border border-slate-200 dark:border-[#263247] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:bg-slate-100 dark:hover:bg-[#192235] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 px-6 py-3 border-b border-slate-200 dark:border-[#263247] bg-white dark:bg-[#0D111B]">
          {[
            { id: 'workflow', label: '1. GitOps Workflow' },
            { id: 'pages-yml', label: '2. .pages.yml Schema' },
            { id: 'json', label: '3. Active JSON State' }
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#5B8CFF] text-white dark:text-[#080B12] font-semibold shadow-sm'
                  : 'bg-slate-100 dark:bg-[#121826] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] border border-slate-200 dark:border-[#263247]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-600 dark:text-[#94A3B8]">
          {activeTab === 'workflow' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-[#5B8CFF]/30 bg-[#5B8CFF]/10 text-slate-900 dark:text-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <Lock className="w-4 h-4 text-[#5B8CFF]" />
                    GitHub-Backed Pages CMS Dashboard
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Edits made in Pages CMS commit straight to{' '}
                    <code className="text-slate-900 dark:text-[#F1F5F9]">main</code> and trigger GitHub Actions to rebuild and publish your static site.
                  </p>
                </div>
                <a
                  href={bundle.settings.cmsDashboardUrl || 'https://app.pagescms.org'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-white dark:text-[#080B12] font-semibold text-xs transition-colors"
                >
                  Open Pages CMS
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#121826] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>
                  Active Data Source:{' '}
                  <strong className="font-mono text-slate-900 dark:text-[#F1F5F9]">{sourceMode}</strong>
                </span>
                <span className="font-mono text-[#7C3AED] dark:text-[#8B7CFF]">
                  dataVersion: {bundle.settings.dataVersion}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'pages-yml' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-slate-900 dark:text-[#F1F5F9]">.pages.yml</span>
                <button
                  type="button"
                  onClick={() => copyText('pages', PAGES_CMS_YAML)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#263247] bg-slate-100 dark:bg-[#121826] text-xs text-slate-900 dark:text-[#F1F5F9] hover:border-[#5B8CFF] cursor-pointer"
                >
                  {copiedKey === 'pages' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'pages' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#080B12] font-mono text-xs text-slate-900 dark:text-[#F1F5F9] overflow-x-auto leading-relaxed">
                {PAGES_CMS_YAML}
              </pre>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-slate-900 dark:text-[#F1F5F9]">
                  Hydrated Portfolio Data
                </span>
                <button
                  type="button"
                  onClick={() => copyText('json', JSON.stringify(bundle, null, 2))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#263247] bg-slate-100 dark:bg-[#121826] text-xs text-slate-900 dark:text-[#F1F5F9] hover:border-[#5B8CFF] cursor-pointer"
                >
                  {copiedKey === 'json' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'json' ? 'Copied' : 'Copy JSON'}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#080B12] font-mono text-xs text-slate-900 dark:text-[#F1F5F9] overflow-x-auto max-h-96 leading-relaxed">
                {JSON.stringify(bundle, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. PROJECT DETAILS MODAL
// ============================================================================

const ProjectDetailsModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
  theme: ThemeMode;
}> = ({ project, onClose, theme }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 dark:bg-[#080B12]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#0D111B] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ProjectArchitectureThumbnail
            variant={project.thumbnail}
            title={project.title}
            theme={theme}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 p-2 rounded-xl border border-slate-200 dark:border-[#263247] bg-white/95 dark:bg-[#080B12]/90 text-slate-900 dark:text-[#F1F5F9] hover:bg-slate-100 dark:hover:bg-[#192235] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#5B8CFF]/15 text-[#2563EB] dark:text-[#5B8CFF] border border-[#5B8CFF]/30">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-[#8B7CFF]/15 text-[#6D28D9] dark:text-[#8B7CFF] border border-[#8B7CFF]/30">
                <Sparkles className="w-3 h-3" />
                Featured Architecture
              </span>
            )}
          </div>

          <div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9]"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              {project.detailedDescription}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-[#F1F5F9] mb-3">
              Key Engineering Capabilities
            </h4>
            <ul className="space-y-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-[#94A3B8]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-[#F1F5F9] mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-[#121826] text-slate-900 dark:text-[#F1F5F9] border border-slate-200 dark:border-[#263247]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#263247] flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#192235] dark:hover:bg-[#232F47] text-slate-900 dark:text-[#F1F5F9] border border-slate-200 dark:border-[#263247] text-sm font-medium transition-colors"
              >
                <span>Source Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-white dark:text-[#080B12] text-sm font-semibold transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 10. ICON HELPER FOR SKILL CATEGORIES
// ============================================================================

const renderSkillIcon = (iconKey: string) => {
  const props = { className: 'w-4 h-4 text-[#2563EB] dark:text-[#5B8CFF]' };
  switch (iconKey) {
    case 'cloud':
      return <Cloud {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'file-code':
      return <FileCode2 {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    default:
      return <Terminal {...props} />;
  }
};

// ============================================================================
// 11. MAIN APPLICATION COMPONENT
// ============================================================================

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [bundle, setBundle] = useState<PortfolioBundle>(() =>
    normalizePortfolioData(EMPTY_PORTFOLIO_BUNDLE)
  );
  const [sourceMode, setSourceMode] = useState<'github-pages-json' | 'empty-json-schema'>(
    'empty-json-schema'
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [typedText, setTypedText] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('All');
  const [skillSearch, setSkillSearch] = useState<string>('');

  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const [cmsModalOpen, setCmsModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const observerRef = useRef<IntersectionObserver | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      triggerToast(`Switched to ${next} theme`);
      return next;
    });
  };

  useEffect(() => {
    let mounted = true;
    loadCentralizedPortfolioData().then(({ data, sourceMode: mode }) => {
      if (!mounted) return;
      setBundle(data);
      setSourceMode(mode);
      if (data.settings.siteTitle) {
        document.title = data.settings.siteTitle;
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'achievements',
      'education',
      'contact'
    ];
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [bundle]);

  useEffect(() => {
    const roles = bundle.profile.rotatingRoles;
    if (!roles || roles.length === 0) return;

    const currentFullRole = roles[roleIndex % roles.length];
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (typedText !== currentFullRole) {
        setTypedText(currentFullRole);
      }
      return;
    }

    let pauseTimer: ReturnType<typeof setTimeout> | null = null;
    const speed = isDeleting ? 34 : 62;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentFullRole) {
        pauseTimer = setTimeout(() => setIsDeleting(true), 1700);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          isDeleting
            ? currentFullRole.substring(0, typedText.length - 1)
            : currentFullRole.substring(0, typedText.length + 1)
        );
      }
    }, speed);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [typedText, isDeleting, roleIndex, bundle.profile.rotatingRoles]);

  const skillCategories = useMemo(() => {
    const orderedCategories: SkillCategory[] = [
      'Operating Systems',
      'Cloud Platforms',
      'DevOps Tools',
      'Automation & Scripting',
      'Monitoring & Logging',
      'Databases',
      'Networking',
      'Version Control',
      'Application Support'
    ];
    const present = new Set(bundle.skills.map((s) => s.category));
    return ['All', ...orderedCategories.filter((c) => present.has(c))];
  }, [bundle.skills]);

  const filteredSkills = useMemo(() => {
    return bundle.skills.filter((skill) => {
      const matchesCat =
        selectedSkillCategory === 'All' || skill.category === selectedSkillCategory;
      const matchesSearch =
        !skillSearch.trim() ||
        skill.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
        skill.category.toLowerCase().includes(skillSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [bundle.skills, selectedSkillCategory, skillSearch]);

  const projectFilters = useMemo(() => {
    const cats = Array.from(new Set(bundle.projects.map((p) => p.category)));
    return ['All', 'Featured', ...cats];
  }, [bundle.projects]);

  const filteredProjects = useMemo(() => {
    return bundle.projects.filter((proj) => {
      if (selectedProjectFilter === 'All') return true;
      if (selectedProjectFilter === 'Featured') return proj.featured;
      return proj.category === selectedProjectFilter;
    });
  }, [bundle.projects, selectedProjectFilter]);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadCv = () => {
    void triggerResumePdfDownload(bundle, triggerToast);
  };

  const handleCopyEmail = () => {
    if (!bundle.socialLinks.email) return;
    navigator.clipboard?.writeText(bundle.socialLinks.email);
    setCopiedEmail(true);
    triggerToast(`Copied ${bundle.socialLinks.email}`);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const { profile, settings, socialLinks } = bundle;
  const navigationItems = settings.navigation || [];
  const sectionVisibility = settings.sectionVisibility || {
    skills: true,
    experience: true,
    projects: true,
    achievements: true,
    education: true
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080B12] text-slate-900 dark:text-[#F1F5F9] antialiased selection:bg-[#5B8CFF]/25 selection:text-slate-900 dark:selection:text-[#F1F5F9] overflow-x-hidden transition-colors duration-200">
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
          style={{
            backgroundImage:
              theme === 'light'
                ? 'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)'
                : 'linear-gradient(to right, #263247 1px, transparent 1px), linear-gradient(to bottom, #263247 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }}
        />
        <div className="absolute -top-40 left-1/4 w-[540px] h-[540px] rounded-full bg-[#5B8CFF]/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-[#8B7CFF]/10 blur-[140px]" />
      </div>

      {/* SECTION 1: HEADER */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 dark:bg-[#080B12]/85 backdrop-blur-xl border-b border-slate-200 dark:border-[#263247] shadow-lg shadow-slate-900/5 dark:shadow-black/30'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <HeaderAnimatedLogo
                name={profile.name}
                profileImage={profile.profileImage}
                dataVersion={settings.dataVersion}
              />
              {settings.brandLogoText && (
                <span className="font-mono font-semibold text-sm sm:text-base tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                  {settings.brandLogoText}
                </span>
              )}
            </a>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-slate-900 dark:text-[#F1F5F9] bg-slate-200/80 dark:bg-[#192235] border border-slate-300 dark:border-[#263247] shadow-sm'
                        : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:bg-slate-100/80 dark:hover:bg-[#121826]/70 border border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <ThemeToggleButton theme={theme} onToggle={handleToggleTheme} compact />

              <button
                type="button"
                onClick={handleDownloadCv}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-white dark:text-[#080B12] font-semibold text-xs sm:text-sm transition-all duration-200 shadow-md shadow-[#5B8CFF]/20 hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] text-slate-900 dark:text-[#F1F5F9] hover:bg-slate-100 dark:hover:bg-[#192235] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-[#263247] bg-white/95 dark:bg-[#0D111B]/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-2xl">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-200/80 dark:bg-[#192235] text-slate-900 dark:text-[#F1F5F9] border border-slate-300 dark:border-[#263247]'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:bg-slate-100 dark:hover:bg-[#121826]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-slate-200 dark:border-[#263247] flex items-center justify-between gap-2 px-2">
              <PermittedSocialIcons socialLinks={socialLinks} size="sm" />
              <div className="flex items-center gap-3">
                <ThemeToggleButton theme={theme} onToggle={handleToggleTheme} />
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCmsModalOpen(true);
                  }}
                  className="text-xs font-mono text-[#2563EB] dark:text-[#5B8CFF] hover:underline cursor-pointer"
                >
                  Pages CMS Docs
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* SECTION 2: HERO BANNER & ABOUT */}
        <section id="home" className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                {profile.availabilityStatus && (
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-[#263247] bg-white/95 dark:bg-[#121826]/90 backdrop-blur-md shadow-sm">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 dark:bg-emerald-400" />
                    </span>
                    <span className="text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                      {profile.availabilityStatus}
                    </span>
                  </div>
                )}

                <div className="space-y-2.5">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] leading-[1.1]">
                    {profile.name}
                  </h1>
                  <p className="text-lg sm:text-xl font-medium text-slate-600 dark:text-[#94A3B8]">
                    {profile.designation}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 h-10 px-4 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#0D111B] font-mono text-xs sm:text-sm whitespace-nowrap shadow-sm">
                  <span className="text-[#2563EB] dark:text-[#5B8CFF] leading-none">$ role --active</span>
                  <span className="text-slate-900 dark:text-[#F1F5F9] font-semibold leading-none inline-flex items-center">
                    <span>{typedText}</span>
                    <span className="inline-block w-2 h-3.5 ml-1 bg-[#7C3AED] dark:bg-[#8B7CFF] animate-pulse" />
                  </span>
                </div>

                <p className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-2xl">
                  {profile.introduction}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#projects')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#5B8CFF] to-[#747FFF] hover:opacity-95 text-white dark:text-[#080B12] font-semibold text-sm transition-all duration-200 shadow-lg shadow-[#5B8CFF]/20 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>View My Work</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:bg-slate-100 dark:hover:bg-[#192235] hover:border-[#5B8CFF]/50 text-slate-900 dark:text-[#F1F5F9] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#2563EB] dark:text-[#5B8CFF]" />
                    <span>Download CV</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('#contact')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-100 dark:bg-[#0D111B] hover:bg-slate-200/70 dark:hover:bg-[#192235] text-slate-900 dark:text-[#F1F5F9] font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#7C3AED] dark:text-[#8B7CFF]" />
                    <span>Contact Me</span>
                  </button>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/90 dark:border-[#263247]/80 max-w-2xl">
                  <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-[#94A3B8] font-mono">
                    {profile.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#5B8CFF]" />
                        {profile.location}
                      </span>
                    )}
                    {profile.yearsExperience && (
                      <>
                        <span>·</span>
                        <span>{profile.yearsExperience}</span>
                      </>
                    )}
                  </div>

                  <PermittedSocialIcons socialLinks={socialLinks} />
                </div>
              </div>

              <div className="lg:col-span-5">
                <ProfileArchitectureIllustration
                  name={profile.name}
                  profileImage={profile.profileImage}
                  dataVersion={settings.dataVersion}
                  theme={theme}
                />
              </div>
            </div>

            {profile.aboutExtended && (
              <div
                id="about"
                className="mt-16 sm:mt-20 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white/95 dark:bg-[#0D111B]/90 backdrop-blur-xl p-6 sm:p-8 shadow-xl scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-3">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#2563EB] dark:text-[#5B8CFF] uppercase tracking-wider">
                      <Terminal className="w-4 h-4" />
                      <span>Engineering Philosophy & Operational Focus</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                      Resilience by Design, Automation by Default
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {profile.aboutExtended}
                    </p>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {profile.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#121826] hover:border-[#5B8CFF]/40 transition-colors"
                      >
                        <div className="font-mono text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#2563EB] to-[#7C3AED] dark:from-[#5B8CFF] dark:to-[#8B7CFF] bg-clip-text text-transparent">
                          {metric.value}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9] mt-1">
                          {metric.label}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] mt-1 leading-snug">
                          {metric.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: SKILLS */}
        {sectionVisibility.skills && (
          <section
            id="skills"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-[#263247]/70 bg-white/60 dark:bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] dark:text-[#5B8CFF]">
                    01 // Technical Stack & Infrastructure Capabilities
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                    Skills & Operational Domains
                  </h2>
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-500 dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    placeholder="Filter tools or platforms..."
                    aria-label="Filter skills"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] text-sm text-slate-900 dark:text-[#F1F5F9] placeholder-slate-400 dark:placeholder-[#94A3B8] focus:outline-none focus:border-[#5B8CFF]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {skillCategories.map((cat) => {
                  const active = selectedSkillCategory === cat;
                  return (
                    <button
                      type="button"
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#5B8CFF] text-white dark:text-[#080B12] font-semibold shadow-md shadow-[#5B8CFF]/20'
                          : 'bg-white dark:bg-[#121826] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] border border-slate-200 dark:border-[#263247] hover:border-[#5B8CFF]/40'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {filteredSkills.length === 0 ? (
                <div className="p-10 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] text-center text-sm text-slate-600 dark:text-[#94A3B8]">
                  No skills match your current filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="group p-5 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:bg-slate-50 dark:hover:bg-[#192235]/80 hover:border-[#5B8CFF]/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-4 shadow-sm"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#080B12] border border-slate-200 dark:border-[#263247] group-hover:border-[#5B8CFF]/40 transition-colors">
                            {renderSkillIcon(skill.icon)}
                          </div>
                          {typeof skill.yearsOfExperience === 'number' && (
                            <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#080B12] text-slate-600 dark:text-[#94A3B8] border border-slate-200 dark:border-[#263247]">
                              {skill.yearsOfExperience}y exp
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F1F5F9] leading-snug">
                            {skill.name}
                          </h3>
                          <p className="text-[11px] font-mono text-slate-500 dark:text-[#94A3B8] mt-1">
                            {skill.category}
                          </p>
                        </div>
                      </div>

                      {typeof skill.proficiency === 'number' && (
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-slate-500 dark:text-[#94A3B8]">Proficiency</span>
                            <span className="text-[#2563EB] dark:text-[#5B8CFF] font-semibold">
                              {skill.proficiency}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#080B12] overflow-hidden border border-slate-200/70 dark:border-[#263247]/60">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#8B7CFF] transition-all duration-700"
                              style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 4: WORK EXPERIENCE */}
        {sectionVisibility.experience && (
          <section
            id="experience"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-[#263247]/70 scroll-mt-20"
          >
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#7C3AED] dark:text-[#8B7CFF]">
                  02 // Career & Production Track Record
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                  Work Experience
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
                  Reverse-chronological experience across core banking operations, Linux/Unix infrastructure, and automation.
                </p>
              </div>

              <div className="relative space-y-8 before:absolute before:inset-y-2 before:left-4 sm:before:left-6 before:w-px before:bg-gradient-to-b before:from-[#5B8CFF] before:via-[#8B7CFF] before:to-slate-200 dark:before:to-[#263247]">
                {bundle.experience.map((exp, index) => (
                  <article key={exp.id} className="relative pl-12 sm:pl-16">
                    <div
                      className={`absolute left-2 sm:left-4 top-6 w-4 h-4 rounded-full border-2 border-white dark:border-[#080B12] ${
                        index === 0
                          ? 'bg-[#5B8CFF] ring-4 ring-[#5B8CFF]/20'
                          : 'bg-[#8B7CFF] ring-4 ring-[#8B7CFF]/15'
                      }`}
                    />

                    <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:border-[#5B8CFF]/40 transition-all shadow-lg space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#080B12] flex items-center justify-center shrink-0 font-mono font-bold text-sm text-[#2563EB] dark:text-[#5B8CFF]">
                            {exp.company.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                              {exp.role}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
                              <span className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                                {exp.company}
                              </span>
                              {exp.employmentType && (
                                <>
                                  <span>·</span>
                                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-100 dark:bg-[#192235] text-[#2563EB] dark:text-[#5B8CFF] border border-slate-200 dark:border-[#263247]">
                                    {exp.employmentType}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
                          <span className="inline-flex items-center gap-1.5 text-slate-900 dark:text-[#F1F5F9]">
                            <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#5B8CFF]" />
                            {exp.startDate} — {exp.endDate}
                          </span>
                          {exp.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#8B7CFF]" />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>

                      {exp.summary && (
                        <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                          {exp.summary}
                        </p>
                      )}

                      {exp.responsibilities?.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-[#F1F5F9]">
                            Core Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((resp, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-[#94A3B8]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#5B8CFF] mt-2 shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.keyContributions?.length > 0 && (
                        <div className="p-4 rounded-xl border border-[#5B8CFF]/25 bg-slate-50 dark:bg-[#080B12]/80 space-y-2.5">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-[#2563EB] dark:text-[#5B8CFF] flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Measurable Impact & Key Contributions
                          </h4>
                          <ul className="space-y-2">
                            {exp.keyContributions.map((contrib, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-slate-900 dark:text-[#F1F5F9]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span>{contrib}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-[#0D111B] text-slate-700 dark:text-[#94A3B8] border border-slate-200 dark:border-[#263247]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 5: PROJECTS */}
        {sectionVisibility.projects && (
          <section
            id="projects"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-[#263247]/70 bg-white/60 dark:bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] dark:text-[#5B8CFF]">
                    03 // Production Engineering & Open-Source Systems
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                    Featured & Technical Projects
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {projectFilters.map((filter) => {
                    const active = selectedProjectFilter === filter;
                    return (
                      <button
                        type="button"
                        key={filter}
                        onClick={() => setSelectedProjectFilter(filter)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#5B8CFF] text-white dark:text-[#080B12] font-semibold shadow-md shadow-[#5B8CFF]/20'
                            : 'bg-white dark:bg-[#121826] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] border border-slate-200 dark:border-[#263247]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:border-[#5B8CFF]/60 transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden shadow-lg"
                  >
                    <div onClick={() => setActiveProjectModal(project)} className="cursor-pointer">
                      <ProjectArchitectureThumbnail
                        variant={project.thumbnail}
                        title={project.title}
                        theme={theme}
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#5B8CFF]">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#8B7CFF]/15 text-[#6D28D9] dark:text-[#8B7CFF] border border-[#8B7CFF]/30">
                              <Sparkles className="w-3 h-3" />
                              Featured
                            </span>
                          )}
                        </div>

                        <h3
                          onClick={() => setActiveProjectModal(project)}
                          className="text-lg font-bold text-slate-900 dark:text-[#F1F5F9] group-hover:text-[#2563EB] dark:group-hover:text-[#5B8CFF] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(project.technologies || []).slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-[#080B12] text-slate-700 dark:text-[#94A3B8] border border-slate-200 dark:border-[#263247]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-slate-200 dark:border-[#263247] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveProjectModal(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#5B8CFF] hover:text-[#7C3AED] dark:hover:text-[#8B7CFF] transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Project Details</span>
                          </button>

                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#080B12] text-[11px] font-mono text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-[#5B8CFF]/50 transition-colors"
                              >
                                Code
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} live site`}
                                className="p-2 rounded-lg border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#080B12] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] hover:border-[#5B8CFF]/50 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 6: ACHIEVEMENTS */}
        {sectionVisibility.achievements && (
          <section
            id="achievements"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-[#263247]/70 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#7C3AED] dark:text-[#8B7CFF]">
                  04 // Industry Credentials & Recognition
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                  Achievements & Certifications
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bundle.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="group p-6 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:border-[#8B7CFF]/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-5 shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5B8CFF]/15 to-[#8B7CFF]/15 border border-[#5B8CFF]/40 flex items-center justify-center shrink-0">
                        <Award className="w-7 h-7 text-[#2563EB] dark:text-[#5B8CFF]" />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-[#7C3AED] dark:text-[#8B7CFF] font-medium">
                            {ach.organization}
                          </span>
                          <span className="text-slate-300 dark:text-[#263247]">•</span>
                          <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8]">
                            {ach.date}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-[#F1F5F9] leading-snug">
                          {ach.title}
                        </h3>

                        <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                          {ach.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-[#263247] flex flex-wrap items-center justify-between gap-2 text-xs">
                      {ach.credentialId ? (
                        <span className="font-mono text-slate-500 dark:text-[#94A3B8]">
                          ID:{' '}
                          <span className="text-slate-900 dark:text-[#F1F5F9]">
                            {ach.credentialId}
                          </span>
                        </span>
                      ) : (
                        <span className="font-mono text-slate-500 dark:text-[#94A3B8]">
                          Verified Credential
                        </span>
                      )}

                      {ach.verificationUrl && (
                        <a
                          href={ach.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] dark:text-[#5B8CFF] hover:text-[#7C3AED] dark:hover:text-[#8B7CFF] transition-colors"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7: EDUCATION */}
        {sectionVisibility.education && (
          <section
            id="education"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-[#263247]/70 bg-white/60 dark:bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-5xl mx-auto space-y-10">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] dark:text-[#5B8CFF]">
                  05 // Academic Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                  Education
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bundle.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:border-[#5B8CFF]/40 transition-all space-y-4 shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080B12] border border-slate-200 dark:border-[#263247] text-[#2563EB] dark:text-[#5B8CFF]">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-[#192235] text-slate-900 dark:text-[#F1F5F9] border border-slate-200 dark:border-[#263247]">
                        {edu.startYear} — {edu.graduationYear}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-[#F1F5F9] leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-[#2563EB] dark:text-[#5B8CFF]">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#94A3B8]">{edu.university}</p>
                    </div>

                    <div className="inline-block px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-xs">
                      {edu.grade}
                    </div>

                    {edu.description && (
                      <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* SECTION 8: FOOTER & CONTACT */}
      <footer
        id="contact"
        className="relative z-10 border-t border-slate-200 dark:border-[#263247] bg-white dark:bg-[#080B12] pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="relative rounded-3xl border border-slate-200 dark:border-[#263247] bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#121826] dark:via-[#0D111B] dark:to-[#192235] p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#5B8CFF]/15 blur-3xl pointer-events-none" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#2563EB] dark:text-[#5B8CFF]">
                  06 // Direct Engineering Contact
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-[#F1F5F9] tracking-tight">
                  {settings.footerCtaTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {settings.footerCtaSubtitle}
                </p>
              </div>

              {socialLinks.email && (
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                  <a
                    href={`mailto:${socialLinks.email}`}
                    target= "_blank"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-white dark:text-[#080B12] font-semibold text-sm transition-all shadow-lg shadow-[#5B8CFF]/20"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{socialLinks.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:bg-slate-100 dark:hover:bg-[#192235] text-xs font-mono text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Email Copied to Clipboard
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-[#263247]">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <BrandLogoMark
                  name={profile.name}
                  profileImage={profile.profileImage}
                  dataVersion={settings.dataVersion}
                  sizeClass="w-8 h-8"
                  innerRadiusClass="rounded-[7px]"
                  textSizeClass="text-xs"
                />
                {settings.brandLogoText && (
                  <span className="font-mono font-semibold text-base text-slate-900 dark:text-[#F1F5F9]">
                    {settings.brandLogoText}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-md">
                {settings.footerSummary}
              </p>
              <PermittedSocialIcons socialLinks={socialLinks} showLabels />
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-[#F1F5F9]">
                Quick Navigation
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="text-slate-600 dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#5B8CFF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-[#F1F5F9]">
                Content Management
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                All portfolio JSON data, images, and PDF resumes are committed to GitHub and managed via Pages CMS.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={settings.cmsDashboardUrl || 'https://app.pagescms.org'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-slate-50 dark:bg-[#121826] hover:border-[#5B8CFF]/60 text-xs font-medium text-slate-900 dark:text-[#F1F5F9] transition-colors"
                >
                  <span>Manage via Pages CMS</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#5B8CFF]" />
                </a>
                <button
                  type="button"
                  onClick={() => setCmsModalOpen(true)}
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#0D111B] hover:border-[#8B7CFF]/60 text-xs font-mono text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F1F5F9] transition-colors cursor-pointer"
                >
                  <span>CMS & GitHub Docs</span>
                  <FileCode2 className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#8B7CFF]" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-[#94A3B8]">
            <p>{settings.copyrightText}</p>
            <button
              type="button"
              onClick={() => scrollToSection('#home')}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-[#263247] bg-white dark:bg-[#121826] hover:bg-slate-100 dark:hover:bg-[#192235] text-slate-900 dark:text-[#F1F5F9] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-4 h-4 text-[#2563EB] dark:text-[#5B8CFF]" />
            </button>
          </div>
        </div>
      </footer>

      <ProjectDetailsModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        theme={theme}
      />

      <CmsArchitectureModal
        isOpen={cmsModalOpen}
        onClose={() => setCmsModalOpen(false)}
        bundle={bundle}
        sourceMode={sourceMode}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#5B8CFF]/40 bg-white/95 dark:bg-[#121826]/95 backdrop-blur-md text-xs font-medium text-slate-900 dark:text-[#F1F5F9] shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;