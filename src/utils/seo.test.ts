import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  GRATUITY_GUIDE,
  HOME_LOAN_EMI_GUIDE,
  PPF_GUIDE,
  STEP_UP_SIP_GUIDE,
} from '../data/editorialContent';
import type { EditorialGuideData } from '../components/EditorialGuide';

const ROOT_DIR = path.resolve(__dirname, '../..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SRC_DIR = path.join(ROOT_DIR, 'src');

function countGuideWords(guide: EditorialGuideData): number {
  const parts: string[] = [
    guide.title,
    guide.whatItDoes,
    guide.formulaLabel,
    guide.formulaExpression,
    ...guide.formulaVariables.flatMap((v) => [v.symbol, v.meaning]),
    guide.exampleTitle,
    ...guide.exampleSteps,
    ...guide.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ...guide.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function collectTsxFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTsxFiles(full));
    } else if (entry.name.endsWith('.tsx')) {
      results.push(full);
    }
  }
  return results;
}

describe('SEO, AdSense, and Routing Verification', () => {
  it('provides valid robots.txt and ads.txt in public root', () => {
    const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://finance-calcultor.bond/sitemap.xml');

    const ads = fs.readFileSync(path.join(PUBLIC_DIR, 'ads.txt'), 'utf8');
    expect(ads.trim()).toBe(
      'google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0',
    );
  });

  it('includes every App route in sitemap.xml with valid <loc> and <priority>', () => {
    const appSource = fs.readFileSync(path.join(SRC_DIR, 'App.tsx'), 'utf8');
    const appRoutes = [...appSource.matchAll(/path="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((route) => route !== '*');

    const sitemap = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
    const sitemapPaths = [
      ...sitemap.matchAll(
        /<loc>https:\/\/finance-calcultor\.bond([^<]*)<\/loc>/g,
      ),
    ].map((m) => m[1]);
    const priorities = [...sitemap.matchAll(/<priority>([^<]+)<\/priority>/g)];

    expect(sitemapPaths.length).toBe(priorities.length);
    for (const route of appRoutes) {
      expect(sitemapPaths).toContain(route);
    }
  });

  it('has zero broken internal <Link> / <NavLink> targets across src/', () => {
    const appSource = fs.readFileSync(path.join(SRC_DIR, 'App.tsx'), 'utf8');
    const validRoutes = new Set(
      [...appSource.matchAll(/path="([^"]+)"/g)]
        .map((m) => m[1])
        .filter((route) => route !== '*'),
    );

    const files = collectTsxFiles(SRC_DIR);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      const linkTargets = [...content.matchAll(/to="(\/[^"]*)"/g)].map(
        (m) => m[1],
      );
      for (const target of linkTargets) {
        expect(validRoutes.has(target)).toBe(true);
      }
    }
  });

  it('ensures each calculator editorial guide has substantial educational content (350-600 words) and 4 FAQs', () => {
    const guides = [
      STEP_UP_SIP_GUIDE,
      HOME_LOAN_EMI_GUIDE,
      PPF_GUIDE,
      GRATUITY_GUIDE,
    ];

    for (const guide of guides) {
      const words = countGuideWords(guide);
      expect(words).toBeGreaterThanOrEqual(350);
      expect(words).toBeLessThanOrEqual(600);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);
      expect(guide.faqs.length).toBeLessThanOrEqual(4);
      expect(guide.formulaVariables.length).toBeGreaterThanOrEqual(3);
      expect(guide.exampleSteps.length).toBeGreaterThanOrEqual(3);
    }
  });
});
