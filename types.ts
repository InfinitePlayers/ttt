export type Player = 'X' | 'O' | null;

export interface GameState {
  board: Player[];
  isXNext: boolean;
  winner: Player | 'Draw' | null;
  winningLine: number[] | null;
}

export interface GameStats {
  playerWins: number;
  aiWins: number;
  draws: number;
}

export enum GameMode {
  PVP = 'PVP',
  AI = 'AI'
}
