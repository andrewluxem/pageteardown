// The captures on /email-popup-examples/. Each note was written from one saved
// capture and is pinned to its id, so the words always match the screenshot
// beside them; a newer board never changes them. To refresh the page, look at
// a newer capture, then change its id and note together and move REVIEWED.
import { flatten, type FlatPage } from './boards';
import type { ScoreboardNight } from './schemas';

/** The day the notes were last checked against the screenshots. */
export const REVIEWED = '2026-12-29';

export type OfferKind = 'percent' | 'dollars' | 'gift';
/** What the first popup screen asks for: an email address, or a tap first. */
export type FirstStep = 'email' | 'tap';

export interface PopupNote {
  id: string;
  offer: string;
  kind: OfferKind;
  firstStep: FirstStep;
  /** What the first screen of the popup asks a visitor to do. */
  asks: string;
}

export const POPUP_NOTES: readonly PopupNote[] = [
  { id: '2026-12-29-athleta-home', offer: '15% off', kind: 'percent', firstStep: 'tap', asks: 'Tap "Get 15% Off". The email and text signup comes after.' },
  { id: '2026-12-29-cotopaxi-home', offer: '20% off a first purchase', kind: 'percent', firstStep: 'tap', asks: 'Answer "Yes, please!" or "No, I\'m good".' },
  { id: '2026-11-20-e-l-f-cosmetics-home', offer: '15% off a first order', kind: 'percent', firstStep: 'email', asks: 'Enter an email address. A cookie notice covers the lower half of the popup.' },
  { id: '2026-12-29-everlane-home', offer: '20% off a first order, or 25% for signing up by text', kind: 'percent', firstStep: 'email', asks: 'Pick womens, mens or both, then enter an email address.' },
  { id: '2026-12-27-jared-jewelers-home', offer: '$50 off $300 or more', kind: 'dollars', firstStep: 'email', asks: 'Enter an email address.' },
  { id: '2026-12-27-kay-home', offer: '$50 off a first purchase of $300 or more', kind: 'dollars', firstStep: 'email', asks: 'Enter an email address, or tap "Decline Offer".' },
  { id: '2026-12-29-parachute-home', offer: '20% off eligible items', kind: 'percent', firstStep: 'tap', asks: 'Say which part of the home needs more softness: bedding, bath or not sure yet.' },
  { id: '2026-12-29-purple-home', offer: 'A free pillow with a select first mattress purchase', kind: 'gift', firstStep: 'email', asks: 'Enter an email address.' },
  { id: '2026-11-11-qvc-home', offer: '15% off, up to $30', kind: 'percent', firstStep: 'email', asks: 'Enter an email address, below a paragraph of consent text.' },
  { id: '2026-12-29-rare-beauty-home', offer: '10% off', kind: 'percent', firstStep: 'tap', asks: 'Tap "Continue" or "No, I\'m good". A cookie notice covers the lower part.' },
  { id: '2026-12-29-saatva-home', offer: '$50 off a mattress', kind: 'dollars', firstStep: 'email', asks: 'Enter an email address.' },
  { id: '2026-12-29-zales-home', offer: '$50 off a first order of $300 or more', kind: 'dollars', firstStep: 'email', asks: 'Enter an email address, or tap "Decline Offer".' },
];

export interface PopupExample extends PopupNote {
  page: FlatPage & { screenshot: string; screenshot_after_popup: string };
}

const hasBothShots = (p: FlatPage | undefined): p is PopupExample['page'] => !!p?.screenshot && !!p.screenshot_after_popup;

/** Each note with its capture, by brand name. Throws when a pinned capture is missing or lacks either screenshot. */
export function popupExamples(nights: ScoreboardNight[], notes: readonly PopupNote[] = POPUP_NOTES): PopupExample[] {
  const byId = new Map(flatten(nights).map((p) => [p.id, p]));
  return notes
    .map((note) => {
      const page = byId.get(note.id);
      if (!hasBothShots(page)) throw new Error(`Popup example "${note.id}" needs a published capture with both screenshots`);
      return { ...note, page };
    })
    .sort((a, b) => a.page.brand.localeCompare(b.page.brand, 'en', { sensitivity: 'base' }));
}
