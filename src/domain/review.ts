/**
 * When to ask for an App Store rating: right after a happy moment (a validated session),
 * never before the 3rd session, then at most once every 120 days. Apple shows the prompt
 * at most 3 times a year anyway; this keeps us from wasting those on a bad moment.
 */
export const REVIEW_FIRST_SESSION = 3;
export const REVIEW_COOLDOWN_DAYS = 120;

export function shouldAskReview(
  lifetimeSessions: number,
  lastAskedAt: number | null,
  now: number,
): boolean {
  if (!Number.isFinite(lifetimeSessions) || lifetimeSessions < REVIEW_FIRST_SESSION) return false;
  if (lastAskedAt === null) return true;
  return now - lastAskedAt >= REVIEW_COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
}
