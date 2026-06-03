/**
 * Spaced Repetition algorithm for cognitive training.
 * SM-2 adapted for game-task review scheduling.
 */

export interface SRSItem {
  id: string;
  gameId: string;
  domain: string;
  userId: string;
  easeFactor: number; // >= 1.3
  intervalDays: number;
  repetitionCount: number;
  nextReviewDate: Date;
  lastReviewDate: Date;
}

export const DEFAULT_EASE_FACTOR = 2.5;
export const MIN_EASE_FACTOR = 1.3;

export function processReview(
  item: SRSItem,
  quality: number // 0-5, 0=complete blackout, 5=perfect
): SRSItem {
  let { easeFactor, intervalDays, repetitionCount } = item;

  if (quality < 3) {
    repetitionCount = 0;
    intervalDays = 1;
  } else {
    repetitionCount += 1;
    if (repetitionCount === 1) {
      intervalDays = 1;
    } else if (repetitionCount === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
  }

  easeFactor = Math.max(
    MIN_EASE_FACTOR,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + intervalDays);

  return {
    ...item,
    easeFactor,
    intervalDays,
    repetitionCount,
    nextReviewDate,
    lastReviewDate: new Date(),
  };
}

export function getDueItems(items: SRSItem[], date: Date = new Date()): SRSItem[] {
  return items.filter((item) => item.nextReviewDate <= date);
}
