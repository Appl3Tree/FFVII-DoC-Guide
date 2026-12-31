import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { WalkthroughView } from '../src/components/views/WalkthroughView';
import type { ChapterId, EditionMode } from '../src/types/guide';

function renderWalkthrough(editionMode: EditionMode, activeChapterFilter: ChapterId | 'all') {
  return renderToStaticMarkup(createElement(WalkthroughView, {
    checked: {},
    onToggle: vi.fn(),
    editionMode,
    guideMode: 'completionist',
    spoilerSafe: true,
    activeChapterFilter,
    showOnlySecrets: false,
    onSetChapterFilter: vi.fn(),
    onSetShowOnlySecrets: vi.fn(),
    onVisitStop: vi.fn(),
  }));
}

function stepLists(html: string): string {
  return Array.from(html.matchAll(/<ol\b[^>]*>(.*?)<\/ol>/gs), (match) => match[1]).join(' ');
}

describe('walkthrough unlocks', () => {
  it('teaches the first mechanics in order without revealing the postgame in Kalm', () => {
    const html = renderWalkthrough('na-pal-intl', 'ch1');
    expect(html).not.toMatch(/Ex-Hard|Extra Missions|New Game\+/i);
    expect(stepLists(html)).toMatch(
      /Memory Capsules — .*Memory Capsule #1 .*Fire Materia beside it.*choose Customize.*Galian Beast.*First Jukebox.*After Dragonfly GL, the game grades/,
    );
  });

  it('gives JP Original players the MP trigger, not the Kalm Limit Breaker pickup', () => {
    const steps = stepLists(renderWalkthrough('jp-2006', 'ch1'));
    expect(steps).toMatch(/MP bar turns yellow, press L1 and R1 together to become Galian Beast/);
    expect(steps).not.toMatch(/Limit Breaker|pick up the Sniper Scope farther west/);
  });

  it('gives players both localized names for the same Chapter 6 crate', () => {
    const html = renderWalkthrough('na-pal-intl', 'ch6');
    expect(stepLists(html)).toMatch(
      /I-2.*12 WRO members survived.*white crate holds the Guard N Barrel \(Guard M Barrel/,
    );
    expect(html).toContain('id="pk-ch06-choppers"');
  });

  it('places postgame modes after the clear file and leaves them out of JP Original', () => {
    const laterEditions = stepLists(renderWalkthrough('na-pal-intl', 'ch12'));
    expect(laterEditions).toMatch(/Save your clear file.*Ex-Hard New Game\+.*Extra Missions/);
    expect(laterEditions).not.toContain('Genesis Rhapsodos');
    expect(renderWalkthrough('jp-2006', 'ch12')).not.toMatch(/Ex-Hard|Extra Missions|New Game\+/i);
  });

  it('includes every capsule’s aim spot in playable order', () => {
    const steps = stepLists(renderWalkthrough('na-pal-intl', 'all'));
    const aimSpots = Array.from(steps.matchAll(/Memory Capsule #(\d+) \([^()]+\):/g), (match) => Number(match[1]));
    expect(aimSpots).toEqual(Array.from({ length: 82 }, (_, index) => index + 1));
  });
});
