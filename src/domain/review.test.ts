import { REVIEW_COOLDOWN_DAYS, shouldAskReview } from './review';

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 8);

describe('shouldAskReview', () => {
  it('waits for the 3rd validated session', () => {
    expect(shouldAskReview(1, null, NOW)).toBe(false);
    expect(shouldAskReview(2, null, NOW)).toBe(false);
    expect(shouldAskReview(3, null, NOW)).toBe(true);
  });

  it('asks again only after the cooldown', () => {
    expect(shouldAskReview(10, NOW - 30 * DAY, NOW)).toBe(false);
    expect(shouldAskReview(10, NOW - REVIEW_COOLDOWN_DAYS * DAY, NOW)).toBe(true);
  });

  it('ignores invalid counts', () => {
    expect(shouldAskReview(Number.NaN, null, NOW)).toBe(false);
  });
});
