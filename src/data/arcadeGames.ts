export interface ArcadeGame {
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export const arcadeGames: ArcadeGame[] = [
  {
    slug: "ultimate-tic-tac-toe",
    title: "Ultimate Tic-Tac-Toe",
    description: "A strategic twist on the classic game — every move sends your opponent to a new board.",
    icon: "⭕",
  },
  {
    slug: "number-of-the-day",
    title: "Number of the Day",
    description: "A new number every day and ten KS3 maths questions built around it — round it, factor it, spot the pattern.",
    icon: "🔢",
  },
  {
    slug: "countdown-numbers",
    title: "Countdown Numbers Round",
    description: "Pick 2 big and 4 small numbers, then race to reach the target using +, −, × and ÷.",
    icon: "🧮",
  },
  {
    slug: "times-table-check",
    title: "Times Table Check",
    description: "Cover the grid, recall the answer, then click to check yourself — quick times tables practice.",
    icon: "✖️",
  },
  {
    slug: "chess",
    title: "Chess",
    description: "The classic game for two players on one device — drag or click to move, with full rules.",
    icon: "♟️",
  },
];
