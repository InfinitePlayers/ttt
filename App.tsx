import React, { useState, useEffect, useCallback } from 'react';
import Square from './components/Square';
import StatsChart from './components/StatsChart';
import { getAiMove } from './services/geminiService';
import { calculateWinner, isBoardFull } from './utils/gameLogic';
import { Player, GameMode, GameStats } from './types';

const App: React.FC = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true); // X always starts
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.AI);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [stats, setStats] = useState<GameStats>({ playerWins: 0, aiWins: 0, draws: 0 });

  // Reset the game board
  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
    setIsAiThinking(false);
  }, []);

  const handleStatsUpdate = useCallback((result: Player | 'Draw') => {
    setStats((prev) => {
      if (result === 'X') return { ...prev, playerWins: prev.playerWins + 1 };
      if (result === 'O') return { ...prev, aiWins: prev.aiWins + 1 };
      return { ...prev, draws: prev.draws + 1 };
    });
  }, []);

  // Check for win/draw status
  useEffect(() => {
    const winInfo = calculateWinner(board);
    if (winInfo) {
      setWinner(winInfo.winner);
      setWinningLine(winInfo.line);
      handleStatsUpdate(winInfo.winner);
    } else if (isBoardFull(board)) {
      setWinner('Draw');
      handleStatsUpdate('Draw');
    }
  }, [board, handleStatsUpdate]);

  // AI Turn Effect
  useEffect(() => {
    if (gameMode === GameMode.AI && !isXNext && !winner && !isAiThinking) {
      const makeAiMove = async () => {
        setIsAiThinking(true);
        // We simulate a delay in the service for better UX
        try {
            const moveIndex = await getAiMove(board, 'O');
            
            if (moveIndex !== -1) {
              setBoard((prev) => {
                const newBoard = [...prev];
                newBoard[moveIndex] = 'O';
                return newBoard;
              });
              setIsXNext(true);
            }
        } catch (e) {
            console.error("AI failed to move", e);
        } finally {
            setIsAiThinking(false);
        }
      };
      makeAiMove();
    }
  }, [isXNext, gameMode, winner, board, isAiThinking]);

  const handleSquareClick = (index: number) => {
    if (board[index] || winner || isAiThinking) return;
    if (gameMode === GameMode.AI && !isXNext) return; // Prevent clicking during AI turn

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const statusMessage = () => {
    if (winner) {
        if (winner === 'Draw') return "It's a Draw!";
        return `Winner: ${winner === 'X' ? 'Player (X)' : gameMode === GameMode.AI ? 'Computer (O)' : 'Player (O)'}`;
    }
    if (isAiThinking) return "Computer is thinking...";
    return `Next Player: ${isXNext ? 'X' : 'O'}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-900 text-slate-100">
      
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-rose-400 bg-clip-text text-transparent mb-2">
          Tic-Tac-Toe AI
        </h1>
        <p className="text-slate-400">Unbeatable Minimax Engine</p>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Game Board */}
        <div className="lg:col-span-2 flex flex-col items-center">
          <div className="mb-6 flex items-center justify-between w-full max-w-sm px-4">
             <div className={`text-xl font-bold px-4 py-2 rounded-lg transition-colors duration-300 ${winner ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-slate-800 border border-slate-700'}`}>
               {statusMessage()}
             </div>
             <button
                onClick={resetGame}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors border border-slate-600"
             >
                Reset
             </button>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700">
            {board.map((value, index) => (
              <Square
                key={index}
                value={value}
                onClick={() => handleSquareClick(index)}
                isWinningSquare={winningLine?.includes(index) ?? false}
                disabled={!!value || !!winner || (gameMode === GameMode.AI && !isXNext)}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Controls & Stats */}
        <div className="flex flex-col gap-6">
          
          {/* Controls Card */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl backdrop-blur-sm">
            <h3 className="text-slate-300 text-sm font-semibold mb-4 uppercase tracking-wider">Game Mode</h3>
            <div className="flex gap-2 p-1 bg-slate-900 rounded-xl">
              <button
                onClick={() => { setGameMode(GameMode.PVP); resetGame(); }}
                className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${
                  gameMode === GameMode.PVP 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                PvP (Local)
              </button>
              <button
                onClick={() => { setGameMode(GameMode.AI); resetGame(); }}
                className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all ${
                  gameMode === GameMode.AI 
                    ? 'bg-rose-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Vs Computer
              </button>
            </div>
            
            <div className="mt-6 text-xs text-slate-500 leading-relaxed">
               Playing against a local <strong>Minimax Algorithm</strong>. This algorithm evaluates all possible future moves to ensure it never loses. Good luck!
            </div>
          </div>

          {/* Stats Chart */}
          <StatsChart stats={stats} />
          
        </div>
      </div>
    </div>
  );
};

export default App;