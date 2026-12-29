import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BOARD_DIR } from '../src/config/board';
import { popupExamples, POPUP_NOTES, REVIEWED } from '../src/lib/popup-examples';
import { scoreboardSchema } from '../src/lib/schemas';
import { dims, frontmatter, makePage, night, ROOT } from './helpers';

const note = { id: '2026-10-30-brand-a-home', offer: '10% off', kind: 'percent', firstStep: 'email', asks: 'Enter an email address.' } as const;
const shots = { screenshot: '/shots/a.webp', screenshot_after_popup: '/shots/a-b.webp' };
const brandA = (extra: object) => night('2026-10-30', [makePage({ brand: 'Brand A', brand_slug: 'brand-a', dimensions: dims(3), ...extra })]);

describe('popup examples', () => {
  it('joins a note to its capture', () => {
    expect(popupExamples([brandA(shots)], [note])[0]!.page.brand).toBe('Brand A');
  });
  it('refuses a missing capture, or one without the second screenshot', () => {
    expect(() => popupExamples([], [note])).toThrow(/2026-10-30-brand-a-home/);
    expect(() => popupExamples([brandA({ screenshot: '/shots/a.webp' })], [note])).toThrow(/both screenshots/);
  });
  it('every published note has its capture, one per brand, none newer than the review', () => {
    const nights = readdirSync(join(ROOT, BOARD_DIR)).filter((f) => f.endsWith('.md')).sort()
      .map((f) => scoreboardSchema.parse(frontmatter(join(ROOT, BOARD_DIR, f))));
    const examples = popupExamples(nights);
    expect(examples).toHaveLength(POPUP_NOTES.length);
    expect(new Set(examples.map((e) => e.page.brand_slug)).size).toBe(POPUP_NOTES.length);
    expect(examples.every((e) => e.page.night <= REVIEWED)).toBe(true);
  });
});
