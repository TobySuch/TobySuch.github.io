import { useCallback, useEffect, useState } from 'react';
import { createDailyPuzzle, toDateKey, type DailyPuzzle } from '../game/dailyPuzzle';

export function useNumberOfTheDay() {
  // The site is pre-rendered, so "today" is only known in the browser. The puzzle
  // is null for the server render and hydration, then filled in after mount.
  const [puzzle, setPuzzle] = useState<DailyPuzzle | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => setPuzzle(createDailyPuzzle(toDateKey(new Date()))), []);

  const toggleReveal = useCallback(() => setRevealed((r) => !r), []);

  return { puzzle, revealed, toggleReveal };
}
