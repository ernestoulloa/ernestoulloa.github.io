import yaml from 'js-yaml';
import type { Locale, StoryGuardrail, StoryLog, StoryOutcome, StorySpecBlock } from '../data/types';

interface RawFrontmatter {
  slug?: string;
  order?: number;
  logNumber?: string;
  featured?: boolean;
  company?: string;
  period?: string;
  location?: string;
  readTime?: string;
  title?: string;
  excerpt?: string;
  quickNoteLead?: string;
  quickNote?: string;
  image?: string;
  imageAlt?: string;
  figureCaption?: string;
  figureMetric?: string;
  tags?: string[];
  schematicId?: string;
  guardrailsHeading?: string;
  guardrails?: StoryGuardrail[];
  specBlock?: StorySpecBlock;
  outcomes?: StoryOutcome[];
}

const rawModules = import.meta.glob('../content/logs/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseMarkdownFile(raw: string): { meta: RawFrontmatter; bodyBefore: string; bodyAfter: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, bodyBefore: raw.trim(), bodyAfter: '' };
  }
  const [, yamlText, body] = match;
  const parsed = (yaml.load(yamlText) as RawFrontmatter) || {};
  const splitParts = body.split(/<!--\s*SPLIT\s*-->/i);
  return {
    meta: parsed,
    bodyBefore: (splitParts[0] || '').trim(),
    bodyAfter: (splitParts[1] || '').trim(),
  };
}

function buildStory(
  raw: string,
  sourceLocale: Locale,
  requestedLocale: Locale
): StoryLog | null {
  const { meta, bodyBefore, bodyAfter } = parseMarkdownFile(raw);
  if (!meta.slug || !meta.title) {
    return null;
  }

  return {
    slug: String(meta.slug),
    order: Number(meta.order ?? 0),
    logNumber: String(meta.logNumber ?? 'LOG'),
    featured: Boolean(meta.featured),
    company: String(meta.company ?? ''),
    period: String(meta.period ?? ''),
    location: String(meta.location ?? ''),
    readTime: String(meta.readTime ?? ''),
    title: String(meta.title),
    excerpt: String(meta.excerpt ?? ''),
    quickNoteLead: String(meta.quickNoteLead ?? ''),
    quickNote: String(meta.quickNote ?? ''),
    image: String(meta.image ?? '/images/hero_bitacora.jpg'),
    imageAlt: String(meta.imageAlt ?? meta.title),
    figureCaption: String(meta.figureCaption ?? ''),
    figureMetric: String(meta.figureMetric ?? ''),
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    schematicId: meta.schematicId ? String(meta.schematicId) : undefined,
    guardrailsHeading: meta.guardrailsHeading ? String(meta.guardrailsHeading) : undefined,
    guardrails: Array.isArray(meta.guardrails) ? meta.guardrails : undefined,
    specBlock: meta.specBlock,
    outcomes: Array.isArray(meta.outcomes) ? meta.outcomes : [],
    bodyBefore,
    bodyAfter,
    sourceLocale,
    isFallbackLocale: sourceLocale !== requestedLocale,
  };
}

function indexByLocale(): Record<Locale, Map<string, StoryLog>> {
  const map: Record<Locale, Map<string, StoryLog>> = {
    en: new Map(),
    es: new Map(),
    de: new Map(),
  };

  Object.entries(rawModules).forEach(([filePath, raw]) => {
    const match = filePath.match(/\/logs\/(en|es|de)\/[^/]+\.md$/);
    if (!match) return;
    const loc = match[1] as Locale;
    const parsed = buildStory(raw, loc, loc);
    if (parsed) {
      map[loc].set(parsed.slug, parsed);
    }
  });

  return map;
}

const INDEX = indexByLocale();

export function getLogs(locale: Locale): StoryLog[] {
  const enMap = INDEX.en;
  const targetMap = INDEX[locale];
  const slugs = new Set([...enMap.keys(), ...targetMap.keys()]);

  const logs: StoryLog[] = [];
  slugs.forEach((slug) => {
    const localized = targetMap.get(slug);
    if (localized) {
      logs.push(localized);
      return;
    }
    const fallback = enMap.get(slug);
    if (fallback) {
      logs.push({
        ...fallback,
        isFallbackLocale: locale !== 'en',
      });
    }
  });

  return logs.sort((a, b) => b.order - a.order);
}

export function getLogBySlug(slug: string, locale: Locale): StoryLog | undefined {
  return getLogs(locale).find((entry) => entry.slug === slug);
}
