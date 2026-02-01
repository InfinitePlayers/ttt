import { Player } from '../types';
import { calculateWinner, isBoardFull } from '../utils/gameLogic';

// Minimax scoring
const SCORES = {
  X: -10, // Player (Minimizer)
  O: 10,  // AI (Maximizer)
  Draw: 0
};

export const getAiMove = async (board: Player[], aiPlayer: 'X' | 'O'): Promise<number> => {
  // Simulate "thinking" time for better UX
  await new Promise(resolve => setTimeout(resolve, 600));

  // Optimization: If board is empty, take center or a corner to save recursion depth
  // (Though 3x3 is small enough that full minimax is instant anyway)
  const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
  if (emptyIndices.length === 9) return 4; // Center

  // Run Minimax
  const result = minimax(board, 0, true);
  return result.move;
};

// Returns { score: number, move: number }
const minimax = (board: Player[], depth: number, isMaximizing: boolean): { score: number, move: number } => {
  const winInfo = calculateWinner(board);
  if (winInfo) {
    const winner = winInfo.winner as 'X' | 'O';
    // Prefer winning sooner (subtract depth from score)
    return { 
      score: SCORES[winner] > 0 ? SCORES[winner] - depth : SCORES[winner] + depth, 
      move: -1 
    };
  }

  if (isBoardFull(board)) {
    return { score: SCORES.Draw, move: -1 };
  }

  if (isMaximizing) {
    // AI's turn (Maximizing 'O')
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        const currentScore = minimax(board, depth + 1, false).score;
        board[i] = null; // Backtrack

        if (currentScore > bestScore) {
          bestScore = currentScore;
          bestMove = i;
        }
      }
    }
    return { score: bestScore, move: bestMove };
  } else {
    // Player's turn (Minimizing 'X')
    let bestScore = Infinity;
    let bestMove = -1;

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        const currentScore = minimax(board, depth + 1, true).score;
        board[i] = null; // Backtrack

        if (currentScore < bestScore) {
          bestScore = currentScore;
          bestMove = i;
        }
      }
    }
    return { score: bestScore, move: bestMove };
  }
};
