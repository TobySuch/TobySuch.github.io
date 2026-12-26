import { randomInt, seededRng } from './mathUtils';
import { generateDailyQuestions, type Question } from './questions';

export interface DailyPuzzle {
  dailyNumber: number;
  questions: Question[];
}

// The visitor's local calendar date, so the puzzle changes at their midnight.
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function createDailyPuzzle(dateKey: string): DailyPuzzle {
  const rng = seededRng(dateKey);
  const dailyNumber = randomInt(rng, 0, 1000);
  return { dailyNumber, questions: generateDailyQuestions(dailyNumber, rng) };
}
