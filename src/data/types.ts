export type Locale = 'en' | 'es' | 'de';
export type Lens = 'all' | 'architect' | 'leadership';
export type DomainFilter = 'all' | 'ai' | 'cloud' | 'leadership';

export interface LocalizedText {
  en: string;
  es: string;
  de: string;
}

export interface Profile {
  name: string;
  initials: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  location: LocalizedText;
  roleTagline: LocalizedText;
  currentRole: LocalizedText;
  leadershipScope: LocalizedText;
  coordinatesLabel: string;
  teamScopeBadge: LocalizedText;
  education: {
    degree: LocalizedText;
    degreeShort: LocalizedText;
    degreeNote: LocalizedText;
    institution: LocalizedText;
    location: LocalizedText;
    period: string;
  };
  languages: Array<{
    name: LocalizedText;
    level: LocalizedText;
  }>;
  references: LocalizedText;
}

export interface LensContent {
  id: Lens;
  shortLabel: LocalizedText;
  label: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
}

export interface MetricItem {
  value: string;
  label: LocalizedText;
  accent?: 'primary' | 'tertiary' | 'secondary';
}

export interface RoleBullet {
  text: LocalizedText;
  tags: Array<'architect' | 'leadership'>;
  metric?: LocalizedText;
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  shortLocation: LocalizedText;
  filterTags: Array<'ai' | 'cloud' | 'leadership'>;
  cardSummary: LocalizedText;
  highlights: LocalizedText[];
  bullets: RoleBullet[];
}

export interface ToolboxPillar {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}

export interface CapabilitySkill {
  name: string;
  tier: 'Core' | 'Proficient' | 'Working';
  roleIds: string[];
}

export interface CapabilityGroup {
  id: string;
  title: LocalizedText;
  lens: 'both' | 'architect' | 'leadership';
  summary: LocalizedText;
  skills: CapabilitySkill[];
}

export interface OperatingPrinciple {
  badge: LocalizedText;
  body: LocalizedText;
}

export interface JourneyChapter {
  id: string;
  city: string;
  countryCode: string;
  countryLabel: LocalizedText;
  period: LocalizedText;
  organization: string;
  role: LocalizedText;
  coords: { x: number; y: number };
  summary: LocalizedText;
}

export interface SchematicNode {
  id: string;
  shortTitle: LocalizedText;
  kind: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
  practices: LocalizedText[];
}

export interface SchematicData {
  id: string;
  title: LocalizedText;
  nodes: SchematicNode[];
}

export interface StoryGuardrail {
  badge: string;
  title: string;
  description: string;
}

export interface StorySpecBlock {
  filename: string;
  badge: string;
  code: string;
}

export interface StoryOutcome {
  value: string;
  label: string;
  accent?: 'primary' | 'tertiary';
}

export interface StoryLog {
  slug: string;
  order: number;
  logNumber: string;
  featured: boolean;
  company: string;
  period: string;
  location: string;
  readTime: string;
  title: string;
  excerpt: string;
  quickNoteLead: string;
  quickNote: string;
  image: string;
  imageAlt: string;
  figureCaption: string;
  figureMetric: string;
  tags: string[];
  schematicId?: string;
  guardrailsHeading?: string;
  guardrails?: StoryGuardrail[];
  specBlock?: StorySpecBlock;
  outcomes: StoryOutcome[];
  bodyBefore: string;
  bodyAfter: string;
  sourceLocale: Locale;
  isFallbackLocale: boolean;
}

export interface UiStrings {
  skipToMain: string;
  nav: {
    stories: string;
    careerLog: string;
    toolbox: string;
    aboutMe: string;
    backToBitacora: string;
    openMenu: string;
    closeMenu: string;
  };
  actions: {
    sayHello: string;
    linkedin: string;
    exportPdf: string;
    copyEmail: string;
    emailCopied: string;
    switchToDark: string;
    switchToLight: string;
    themeDarkShort: string;
    themeLightShort: string;
    readFieldNote: string;
    readNote: string;
    closeNote: string;
    openFullLog: string;
    showBullets: string;
    hideBullets: string;
    aboutMeCta: string;
  };
  hero: {
    issueBadge: string;
    roleBadge: string;
    headline: string;
    bio: string;
  };
  stories: {
    eyebrow: string;
    heading: string;
    hint: string;
    featuredSuffix: string;
    fallbackBadge: string;
  };
  career: {
    eyebrow: string;
    heading: string;
    lensLabel: string;
    filters: {
      all: string;
      ai: string;
      cloud: string;
      leadership: string;
    };
  };
  article: {
    taggedPrefix: string;
    schematicEyebrow: string;
    schematicHint: string;
    stagePrefix: string;
    continueReading: string;
    measuredOutcomes: string;
    aboutAuthor: string;
    authorBio: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  about: {
    eyebrow: string;
    rolePill: string;
    headline: string;
    intro: string;
    routeCaption: string;
    storyEyebrow: string;
    storyHeading: string;
    principlesEyebrow: string;
    principlesHeading: string;
    chaptersEyebrow: string;
    chaptersHeading: string;
    chaptersSubtitle: string;
    mapHint: string;
    educationEyebrow: string;
    educationHeading: string;
    spokenLanguagesLabel: string;
    multilingualTitle: string;
    referencesLabel: string;
    letsTalkEyebrow: string;
    letsTalkHeading: string;
    letsTalkBody: string;
  };
  print: {
    experienceHeading: string;
    capabilitiesHeading: string;
    educationHeading: string;
    languagesHeading: string;
    referencesHeading: string;
    lensPrefix: string;
  };
  footer: {
    tagline: string;
  };
  landing: {
    perspectiveHeading: string;
    principlesHeading: string;
    capabilitiesHeading: string;
    capabilitiesSubheading: string;
    featuredLabel: string;
    exploreStories: string;
  };
}
