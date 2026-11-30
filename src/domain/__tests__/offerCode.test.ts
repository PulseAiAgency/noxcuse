import { OFFER_CODE_NOTICE, offerReminderDate } from '../paywall';

describe('offer codes', () => {
  const day = 86_400_000;
  const now = Date.UTC(2026, 11, 1);

  it('reminds 3 days before the end of a free month that will renew', () => {
    expect(offerReminderDate(now + 30 * day, true, now)).toBe(now + 27 * day);
  });

  it('does not remind when nothing will be charged or when it is a paid year', () => {
    expect(offerReminderDate(now + 30 * day, false, now)).toBeNull();
    expect(offerReminderDate(now + 365 * day, true, now)).toBeNull();
    expect(offerReminderDate(null, true, now)).toBeNull();
  });

  it('does not schedule a reminder in the past', () => {
    expect(offerReminderDate(now + 2 * day, true, now)).toBeNull();
  });

  it('tells the player they will be charged after the free period', () => {
    expect(OFFER_CODE_NOTICE).toMatch(/prélevé automatiquement/);
    expect(OFFER_CODE_NOTICE).toMatch(/24 h avant la fin/);
  });
});
