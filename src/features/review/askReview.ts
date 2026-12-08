import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';

import { shouldAskReview } from '@/domain/review';

const KEY = 'noskip.reviewAskedAt';

/** Asks for a rating after a validated session, when the rules allow it. Never throws. */
export async function maybeAskReview(lifetimeSessions: number): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const last = raw ? Number(raw) : null;
    const now = Date.now();
    if (!shouldAskReview(lifetimeSessions, Number.isFinite(last) ? last : null, now)) return;
    if (!(await StoreReview.hasAction())) return;
    await AsyncStorage.setItem(KEY, String(now));
    await StoreReview.requestReview();
  } catch {
    // A rating prompt must never get in the way of the game.
  }
}
