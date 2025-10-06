import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  RotateCcw, 
  Trophy, 
  Users, 
  Coins,
  Zap,
  Target,
  Wallet,
  Play,
  Shuffle,
  X,
  Minimize2,
  CheckCircle,
  Shield,
  GamepadIcon,
  Crown,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const omcolorfulLogo = "/assets/84a24289559735068ca68f34c3def0beeb5b1abf.png";
const cronosHeroImage = "/assets/860e6998d05ec8fd619113f875b524792505766d.png";
const ticTacToeLogo = "/assets/161ad3bf28f7ef3c428528c01f50ec1907dddb8b.png";


import { AnimatedTicTacToeExample } from './AnimatedTicTacToeExample';

type Player = 'X' | 'O' | null;
type Board = Player[];

interface GameState {
  gameMode: 'practice' | 'multiplayer';
  selectedTier: string;
  gameStarted: boolean;
  walletConnected: boolean;
}

interface TicTacToeProps {
  currency?: string;
  smartChain?: string;
  onGameStart?: (gameMode: 'practice' | 'multiplayer', selectedTier?: string, walletConnected?: boolean) => void;
  isFullscreen?: boolean;
  onGameExit?: () => void;
  gameState?: GameState;
  onGameStateChange?: (newState: Partial<GameState>) => void;
  globalWalletConnected?: boolean;
}

export function TicTacToe({ 
  currency = 'OCP', 
  smartChain = 'cronos',
  onGameStart,
  isFullscreen = false,
  onGameExit,
  gameState,
  onGameStateChange,
  globalWalletConnected = false
}: TicTacToeProps) {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [showSignatureDialog, setShowSignatureDialog] = useState(false);
  const [showWagerDialog, setShowWagerDialog] = useState(false);
  const [showAgreementDialog, setShowAgreementDialog] = useState(false);
  const [showDrawChoiceDialog, setShowDrawChoiceDialog] = useState(false);
  
  // Use gameState from props if available, otherwise use local state
  const gameMode = gameState?.gameMode || 'multiplayer';
  const selectedTier = gameState?.selectedTier || '';
  const walletConnected = gameState?.walletConnected || false;
  const gameStarted = gameState?.gameStarted || false;
  const [gameStats, setGameStats] = useState({
    wins: 12,
    losses: 3,
    draws: 7,
    earnings: 142.50
  });

  const getCurrencySymbol = () => {
    switch (currency) {
      case 'CRO': return 'CRO';
      case 'SOL': return 'SOL';
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return 'OCP';
    }
  };

  const wagerTiers = [
    { id: '1', amount: 10, prize: 19.60, fee: 0.40 },
    { id: '2', amount: 30, prize: 58.80, fee: 1.20 },
    { id: '3', amount: 50, prize: 98.00, fee: 2.00 }
  ];

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  const checkWinner = (board: Board): Player => {
    for (const [a, b, c] of winningCombinations) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    
    if (board.every(cell => cell !== null)) {
      return 'draw' as Player;
    }
    
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) {
      return;
    }
    
    // In multiplayer mode, only allow moves if game has started
    // In practice mode, always allow moves
    if (gameMode === 'multiplayer' && !gameStarted) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      
      // If it's a draw, show choice dialog
      if (gameWinner === 'draw') {
        // Update draws count but no prize for draws
        if (gameMode === 'multiplayer' && gameStarted) {
          setGameStats(prev => ({
            ...prev,
            draws: prev.draws + 1
          }));
        }
        // Show draw choice dialog after a short delay to let players see the draw
        setTimeout(() => {
          setShowDrawChoiceDialog(true);
        }, 1000);
      } else {
        // Definitive winner - end the game
        // Update stats and earnings only for multiplayer mode
        if (gameMode === 'multiplayer' && gameStarted) {
          const tier = wagerTiers.find(t => t.id === selectedTier);
          if (gameWinner === 'X') {
            setGameStats(prev => ({
              ...prev,
              wins: prev.wins + 1,
              earnings: prev.earnings + (tier?.prize || 0)
            }));
          } else if (gameWinner === 'O') {
            setGameStats(prev => ({
              ...prev,
              losses: prev.losses + 1
            }));
          }
        }
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    // Don't reset gameStarted to false if we're in fullscreen mode
    if (!isFullscreen) {
      onGameStateChange?.({ gameStarted: false });
    } else if (gameMode === 'practice') {
      onGameStateChange?.({ gameStarted: true });
    }
  };

  const handleModeSwitch = (mode: 'practice' | 'multiplayer') => {
    if (mode === 'multiplayer' && !walletConnected) {
      onGameStateChange?.({ gameMode: mode });
      // If wallet is connected globally, show agreement dialog
      // Otherwise show wallet connection dialog
      if (globalWalletConnected) {
        setShowAgreementDialog(true);
      } else {
        setShowSignatureDialog(true);
      }
    } else {
      onGameStateChange?.({ gameMode: mode });
      resetGame();
    }
  };

  const handleSignatureAccept = () => {
    onGameStateChange?.({ walletConnected: true });
    setShowSignatureDialog(false);
  };

  const handleAgreementAccept = () => {
    // Since wallet is already connected globally, just accept the agreement
    onGameStateChange?.({ walletConnected: true });
    setShowAgreementDialog(false);
  };

  const handleWagerSelection = (isQuickStart = false) => {
    if (isQuickStart) {
      handleStartGame('1');
    } else {
      setShowWagerDialog(true);
    }
  };

  const handleStartGame = (tierId: string) => {
    onGameStateChange?.({ 
      selectedTier: tierId, 
      gameStarted: true 
    });
    setShowWagerDialog(false);
    resetGame();
    
    // Trigger fullscreen mode
    if (onGameStart) {
      onGameStart(gameMode, tierId, walletConnected);
    }
  };

  const handlePracticeStart = () => {
    onGameStateChange?.({ 
      gameMode: 'practice',
      gameStarted: true 
    });
    resetGame();
    
    // Trigger fullscreen mode for practice
    if (onGameStart) {
      onGameStart('practice', '', false);
    }
  };

  const handleDrawRematch = () => {
    setShowDrawChoiceDialog(false);
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  const handleDrawQuit = () => {
    setShowDrawChoiceDialog(false);
    // Exit the game completely
    if (onGameExit) {
      onGameExit();
    }
  };

  // Ensure game is properly initialized for fullscreen
  useEffect(() => {
    if (isFullscreen && gameMode === 'practice' && !gameStarted) {
      onGameStateChange?.({ gameStarted: true });
    }
  }, [isFullscreen, gameMode, gameStarted, onGameStateChange]);

  // Fullscreen Game View
  if (isFullscreen) {
    return (
      <div className="min-h-screen bg-primary-theme text-theme-primary relative overflow-hidden floating-orbs">
        {/* Modern Glass Background */}
        <div className="absolute inset-0 bg-overlay-theme z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.12),transparent_60%)] z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(59,130,246,0.10),transparent_60%)] z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.08),transparent_60%)] z-0"></div>
        
        {/* Exit Button - Fixed positioning and high z-index */}
        <div className="fixed top-3 sm:top-4 right-3 sm:right-4 z-[9999]">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Exit button clicked');
              onGameExit?.();
            }}
            className="w-10 h-10 sm:w-12 sm:h-12 glass-card glass-card-pink rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 cursor-pointer shadow-xl pulse-rainbow"
            aria-label="Exit Game"
            type="button"
          >
            <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5 text-pink-glow group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Game Header - Responsive Layout */}
        <div className="relative z-10 pt-2 sm:pt-3 pb-2 sm:pb-3">
          {/* Desktop Layout Above 1100px - Split Layout */}
          <div className="hidden xl:block">
            <div className="flex justify-between items-start mx-4 max-w-7xl mx-auto">
              {/* Left: Game Details */}
              <div className="glass-card glass-card-white rounded-xl p-4 max-w-md">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center overflow-hidden glass-card glass-card-purple shadow-lg pulse-rainbow flex-shrink-0">
                    <img 
                      src={ticTacToeLogo} 
                      alt="Tic-Tac-Toe Logo" 
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <div>
                    <h1 className="text-xl text-rainbow-gradient">Tic-Tac-Toe</h1>
                    <p className="text-sm text-theme-secondary">Gaming Mode</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className="glass-card glass-card-purple text-purple-glow border-none px-3 py-1 text-sm">
                    <Zap className="w-3 h-3 mr-1" />
                    {gameMode === 'practice' ? 'Practice' : 'Multiplayer'}
                  </Badge>
                  {gameMode === 'multiplayer' && selectedTier && (
                    <Badge className="glass-card glass-card-emerald text-emerald-glow border-none px-3 py-1 text-sm">
                      <Crown className="w-3 h-3 mr-1" />
                      Tier {selectedTier} • {getCurrencySymbol()}{wagerTiers.find(t => t.id === selectedTier)?.amount}
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* Right: Empty space for game menu (will be positioned absolute later) */}
              <div></div>
            </div>
          </div>

          {/* Mobile/Tablet Layout Below 1100px - Centered */}
          <div className="xl:hidden">
            <div className="glass-card glass-card-white rounded-xl p-3 sm:p-4 mx-3 sm:mx-4 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 sm:space-x-4">
                {/* Left: Game Title & Logo */}
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center overflow-hidden glass-card glass-card-purple shadow-lg pulse-rainbow flex-shrink-0">
                    <img 
                      src={ticTacToeLogo} 
                      alt="Tic-Tac-Toe Logo" 
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h1 className="text-lg sm:text-xl lg:text-2xl text-rainbow-gradient">
                      Tic-Tac-Toe
                    </h1>
                    <p className="text-xs sm:text-sm text-theme-secondary">Gaming Mode</p>
                  </div>
                </div>
                
                {/* Center: Game Mode & Tier Badges */}
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Badge className="glass-card glass-card-purple text-purple-glow border-none px-2 sm:px-3 py-1 text-xs sm:text-sm">
                    <Zap className="w-3 h-3 mr-1" />
                    {gameMode === 'practice' ? 'Practice' : 'Multiplayer'}
                  </Badge>
                  {gameMode === 'multiplayer' && selectedTier && (
                    <Badge className="glass-card glass-card-emerald text-emerald-glow border-none px-2 sm:px-3 py-1 text-xs sm:text-sm">
                      <Crown className="w-3 h-3 mr-1" />
                      Tier {selectedTier} • {getCurrencySymbol()}{wagerTiers.find(t => t.id === selectedTier)?.amount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Game Content - Responsive Layout */}
        <div className="flex flex-col items-center justify-center relative z-10 px-3 sm:px-4" 
             style={{ 
               minHeight: 'calc(100vh - 200px)', 
               maxHeight: 'calc(100vh - 200px)' 
             }}>
          
          {/* Game Status - Compact */}
          <div className="text-center mb-3 sm:mb-4 lg:mb-6 w-full max-w-md">
            {!winner ? (
              <div className="glass-card glass-card-cyan rounded-xl p-2 sm:p-3 lg:p-4 mx-auto">
                <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                  <span className="text-sm sm:text-base text-theme-primary">Current Player:</span>
                  <Badge className={`text-sm sm:text-base px-2 sm:px-3 lg:px-4 py-1 sm:py-2 glass-card shadow-lg ${
                    currentPlayer === 'X' 
                      ? 'glass-card-red text-red-glow' 
                      : 'glass-card-blue text-blue-glow'
                  }`}>
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    Player {currentPlayer}
                  </Badge>
                </div>
              </div>
            ) : (
              <div className="glass-card glass-card-emerald rounded-xl p-2 sm:p-3 lg:p-4 mx-auto">
                {winner === 'draw' ? (
                  <Badge className="glass-card glass-card-yellow text-yellow-glow text-sm sm:text-base lg:text-lg px-3 sm:px-4 lg:px-6 py-2 sm:py-3 shadow-xl">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <span className="break-words">Draw! Choose your next move...</span>
                  </Badge>
                ) : winner === 'X' ? (
                  <Badge className="glass-card glass-card-emerald text-emerald-glow text-sm sm:text-base lg:text-lg px-3 sm:px-4 lg:px-6 py-2 sm:py-3 shadow-xl pulse-rainbow">
                    <Trophy className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <span className="break-words">You Win! {gameMode === 'multiplayer' ? `+${getCurrencySymbol()}${wagerTiers.find(t => t.id === selectedTier)?.prize}` : ''}</span>
                  </Badge>
                ) : (
                  <Badge className="glass-card glass-card-red text-red-glow text-sm sm:text-base lg:text-lg px-3 sm:px-4 lg:px-6 py-2 sm:py-3 shadow-xl">
                    <X className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    Computer Wins!
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Game Board - Responsive Size */}
          <div className="flex justify-center mb-3 sm:mb-4 lg:mb-6">
            <div className="glass-card glass-card-white rounded-xl p-2 sm:p-3 lg:p-4 xl:p-6 shadow-2xl">
              <div className="grid grid-cols-3 gap-1 sm:gap-2 lg:gap-3 max-w-xs sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto">
                {board.map((cell, index) => (
                  <button
                    key={index}
                    onClick={() => handleCellClick(index)}
                    disabled={!!cell || !!winner}
                    className="aspect-square w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 glass-card glass-card-white rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed relative overflow-hidden shadow-lg hover:shadow-xl"
                  >
                    {/* Interactive hover effects */}
                    {!cell && (
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 to-blue-100/30 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                    )}
                    {cell && (
                      <span className={`text-xl sm:text-2xl lg:text-3xl xl:text-4xl transition-all duration-300 ${ 
                        cell === 'X' ? 'text-red-glow drop-shadow-lg' : 'text-blue-glow drop-shadow-lg'
                      }`}>
                        {cell}
                      </span>
                    )}
                    {/* Subtle glow effect for empty cells */}
                    {!cell && !winner && (
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Game Controls - Desktop Layout (Above 1100px) */}
          <div className="hidden xl:block fixed bottom-6 right-6 z-40">
            <div className="glass-card glass-card-white rounded-xl p-4 shadow-2xl max-w-sm">
              <h3 className="text-lg text-theme-primary mb-3 text-center">Game Menu</h3>
              <div className="flex flex-col gap-2">
                <Button 
                  onClick={resetGame}
                  className="btn-blue btn-glass text-white px-4 py-2 text-sm shadow-lg"
                  size="sm"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  New Game
                </Button>
                {winner && (
                  <Button 
                    onClick={resetGame}
                    className="btn-emerald btn-glass text-white px-4 py-2 text-sm shadow-lg pulse-rainbow"
                    size="sm"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Play Again
                  </Button>
                )}
                <Button
                  onClick={() => {
                    console.log('Exit fullscreen button clicked');
                    onGameExit?.();
                  }}
                  variant="outline"
                  className="glass-card border-white/30 text-theme-secondary hover:bg-white/10 px-4 py-2 text-sm shadow-lg"
                  size="sm"
                >
                  <Minimize2 className="w-4 h-4 mr-2" />
                  Exit Game
                </Button>
              </div>
            </div>
          </div>

          {/* Game Controls - Mobile/Tablet Layout (Below 1100px) */}
          <div className="xl:hidden flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-lg">
            <Button 
              onClick={resetGame}
              className="btn-blue btn-glass text-white px-3 sm:px-4 py-2 text-xs sm:text-sm shadow-lg"
              size="sm"
            >
              <RotateCcw className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              New Game
            </Button>
            {winner && (
              <Button 
                onClick={resetGame}
                className="btn-emerald btn-glass text-white px-3 sm:px-4 py-2 text-xs sm:text-sm shadow-lg pulse-rainbow"
                size="sm"
              >
                <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                Play Again
              </Button>
            )}
            <Button
              onClick={() => {
                console.log('Exit fullscreen button clicked');
                onGameExit?.();
              }}
              variant="outline"
              className="glass-card border-white/30 text-theme-secondary hover:bg-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm shadow-lg"
              size="sm"
            >
              <Minimize2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              Exit
            </Button>
          </div>
        </div>

        {/* Bottom Wager Panel - Show above 864px (hidden below) */}
        <div className="hidden md:block fixed bottom-0 left-0 right-0 z-30">
          <div className="glass-card glass-card-white border-t border-white/20 p-3 lg:p-4">
            <div className="max-w-6xl mx-auto">
              {gameMode === 'practice' ? (
                <div className="text-center">
                  <p className="text-sm lg:text-base text-theme-secondary">
                    🎯 Practice Mode - Perfect your skills with unlimited games!
                  </p>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row items-center justify-between space-y-2 lg:space-y-0">
                  {/* Left: Game Info */}
                  <div className="flex items-center space-x-4 lg:space-x-6">
                    <div className="text-center">
                      <div className="text-sm lg:text-base text-theme-secondary">Current Wager</div>
                      <div className="text-lg lg:text-xl text-emerald-glow">
                        {getCurrencySymbol()}{wagerTiers.find(t => t.id === selectedTier)?.amount || '0'}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm lg:text-base text-theme-secondary">Win Prize</div>
                      <div className="text-lg lg:text-xl text-emerald-glow">
                        {getCurrencySymbol()}{wagerTiers.find(t => t.id === selectedTier)?.prize || '0'}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm lg:text-base text-theme-secondary">Draw Rule</div>
                      <div className="text-lg lg:text-xl text-yellow-glow">
                        Continue Playing
                      </div>
                    </div>
                  </div>
                  
                  {/* Right: Game Status */}
                  <div className="flex items-center space-x-3">
                    <Badge className="glass-card glass-card-purple text-purple-glow border-none px-3 py-1">
                      <Crown className="w-3 h-3 mr-1" />
                      Tier {selectedTier}
                    </Badge>
                    <div className="text-sm lg:text-base text-theme-secondary">
                      Multiplayer Tournament • 2% Platform Fee
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compact Game Info - Show below 864px only */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30">
          <div className="glass-card glass-card-white border-t border-white/20 p-2">
            <div className="text-center">
              <p className="text-xs text-theme-secondary px-2">
                {gameMode === 'practice' 
                  ? '🎯 Practice Mode - Perfect your skills!' 
                  : `💰 Win: ${getCurrencySymbol()}${wagerTiers.find(t => t.id === selectedTier)?.prize} • Draw: Continue Playing`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Modern Dashboard View
  return (
    <>
      <div className="space-y-8">
        {/* Modern Hero Header */}
        <div className="glass-card glass-card-purple rounded-3xl p-4 sm:p-8 pulse-rainbow shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl glass-card glass-card-purple shadow-xl overflow-hidden flex-shrink-0 pulse-rainbow">
                <img 
                  src={ticTacToeLogo} 
                  alt="Tic-Tac-Toe Logo" 
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl sm:text-4xl font-bold text-rainbow-gradient">Tic-Tac-Toe</h2>
                <p className="text-theme-secondary text-sm sm:text-lg mt-1 hidden sm:block">
                  The future of gaming • Network: {smartChain.charAt(0).toUpperCase() + smartChain.slice(1)}
                </p>
                <p className="text-theme-secondary text-xs mt-1 sm:hidden">
                  Future Gaming • {smartChain.charAt(0).toUpperCase() + smartChain.slice(1)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
              <Badge className="glass-card glass-card-emerald text-emerald-glow border-none px-2 sm:px-4 py-1 sm:py-2 shadow-lg text-xs sm:text-sm">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Live
              </Badge>
              <Badge className="glass-card glass-card-cyan text-cyan-glow border-none px-2 sm:px-4 py-1 sm:py-2 shadow-lg text-xs sm:text-sm">
                <GamepadIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Ready
              </Badge>
            </div>
          </div>

          {/* Enhanced Game Mode Selection */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6">
              <Button
                onClick={() => handleModeSwitch('practice')}
                variant={gameMode === 'practice' ? 'default' : 'outline'}
                className={gameMode === 'practice' 
                  ? 'btn-blue btn-glass text-white w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-lg' 
                  : 'glass-card border-blue-300/50 hover:bg-blue-50/50 text-blue-glow w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-lg'
                }
                size="lg"
              >
                <Target className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                Practice Mode
              </Button>
              <Button
                onClick={() => handleModeSwitch('multiplayer')}
                variant={gameMode === 'multiplayer' ? 'default' : 'outline'}
                className={gameMode === 'multiplayer' 
                  ? 'btn-purple btn-glass text-white w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-lg pulse-rainbow' 
                  : 'glass-card border-purple-300/50 hover:bg-purple-50/50 text-purple-glow w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-lg'
                }
                size="lg"
              >
                <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                Multiplayer
              </Button>
            </div>
            <div className="text-center mt-4">
              <p className="text-sm sm:text-lg text-theme-secondary px-2">
                {gameMode === 'practice' 
                  ? '🎯 Practice against AI - No risk, unlimited games for mastering your skills!' 
                  : walletConnected 
                    ? '🚀 Ready to compete and earn crypto rewards!'
                    : globalWalletConnected
                      ? '⚡ Accept game terms to start earning real rewards!'
                      : '🔗 Connect your wallet to unlock multiplayer tournaments and crypto earnings!'
                }
              </p>
            </div>
          </div>

          {/* Enhanced Practice Game Controls */}
          {gameMode === 'practice' && (
            <div className="mb-6 sm:mb-8">
              <div className="glass-card glass-card-blue rounded-2xl p-4 sm:p-8 shadow-xl">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-xl">
                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-theme-primary mb-3">Practice Arena</h3>
                  <p className="text-theme-secondary text-sm sm:text-lg mb-4 sm:mb-6 max-w-2xl mx-auto px-2">
                    Master your strategy in our risk-free practice environment. Play unlimited games and prepare for multiplayer tournaments!
                  </p>
                  <Button
                    onClick={handlePracticeStart}
                    className="btn-glass bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl shadow-xl pulse-rainbow"
                    size="lg"
                  >
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                    Enter Practice Arena
                  </Button>
                </div>
                <div className="text-center text-theme-secondary mt-4 sm:mt-6">
                  <p className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm">
                    <span className="flex items-center space-x-1">
                      <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>No rewards • Risk-free • Perfect for beginners</span>
                    </span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 hidden sm:block" />
                    <span className="text-center">Switch to Multiplayer to earn crypto!</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Multiplayer Game Controls */}
          {gameMode === 'multiplayer' && walletConnected && (
            <div className="mb-8">
              {!gameStarted ? (
                <div className="space-y-6">
                  {/* Premium Quick Start Section */}
                  <div className="glass-card glass-card-yellow rounded-2xl p-4 sm:p-8 shadow-xl pulse-rainbow">
                    <div className="text-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-xl">
                        <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <h3 className="text-lg sm:text-2xl font-bold text-theme-primary mb-3">⚡ Quick Start Tournament</h3>
                      <p className="text-theme-secondary text-sm sm:text-lg mb-4 sm:mb-6 max-w-2xl mx-auto px-2">
                        Jump into instant action! Default {getCurrencySymbol()}{wagerTiers[0].amount} entry with {getCurrencySymbol()}{wagerTiers[0].prize} prize pool. Perfect for quick matches!
                      </p>
                      <Button
                        onClick={() => handleWagerSelection(true)}
                        className="btn-glass bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white w-full sm:w-auto px-6 sm:px-12 py-3 sm:py-5 text-lg sm:text-xl shadow-xl pulse-rainbow"
                        size="lg"
                      >
                        <Shuffle className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                        Quick Start Game
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 max-w-lg mx-auto">
                      <div className="text-center glass-card glass-card-white rounded-xl p-3 sm:p-4">
                        <div className="text-lg sm:text-xl font-bold text-yellow-glow">{getCurrencySymbol()}{wagerTiers[0].amount}</div>
                        <div className="text-theme-secondary text-sm">Entry Fee</div>
                      </div>
                      <div className="text-center glass-card glass-card-white rounded-xl p-3 sm:p-4">
                        <div className="text-lg sm:text-xl font-bold text-emerald-glow">{getCurrencySymbol()}{wagerTiers[0].prize}</div>
                        <div className="text-theme-secondary text-sm">Win Prize</div>
                      </div>
                      <div className="text-center glass-card glass-card-white rounded-xl p-3 sm:p-4">
                        <div className="text-lg sm:text-xl font-bold text-yellow-glow">Continue</div>
                        <div className="text-theme-secondary text-sm">Draw Rule</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced Divider */}
                  <div className="flex items-center space-x-3 sm:space-x-6">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
                    <span className="text-theme-secondary font-medium px-3 sm:px-4 py-1 sm:py-2 glass-card glass-card-white rounded-full shadow-lg text-sm">OR</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
                  </div>
                  
                  {/* Enhanced Custom Play Button */}
                  <div className="text-center">
                    <div className="glass-card glass-card-purple rounded-2xl p-4 sm:p-8">
                      <h4 className="text-lg sm:text-xl font-bold text-theme-primary mb-3 sm:mb-4">🎲 Custom Tournament</h4>
                      <p className="text-theme-secondary mb-4 sm:mb-6 text-sm sm:text-base px-2">
                        Choose your stake level and compete for bigger rewards
                      </p>
                      <Button
                        onClick={() => handleWagerSelection(false)}
                        variant="outline"
                        className="glass-card border-purple-300/50 hover:bg-purple-50/50 text-purple-glow w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 text-base sm:text-lg shadow-lg"
                        size="lg"
                      >
                        <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                        Choose Custom Wager
                      </Button>
                      <p className="text-theme-secondary mt-3 text-xs sm:text-sm px-2">
                        Select from {getCurrencySymbol()}{wagerTiers[0].amount}, {getCurrencySymbol()}{wagerTiers[1].amount}, or {getCurrencySymbol()}{wagerTiers[2].amount} tournament tiers
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="glass-card glass-card-emerald rounded-2xl p-4 sm:p-6 inline-block shadow-xl pulse-rainbow">
                    <Badge className="text-emerald-glow text-sm sm:text-lg px-4 sm:px-6 py-2 sm:py-3 border-none">
                      <Crown className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Tournament Active - Tier {selectedTier} ({getCurrencySymbol()}{wagerTiers.find(t => t.id === selectedTier)?.amount} stake)</span>
                      <span className="sm:hidden">Tier {selectedTier} Active</span>
                    </Badge>
                    <div className="mt-3 sm:mt-4">
                      <Button
                        onClick={resetGame}
                        variant="outline"
                        className="glass-card border-red-300/50 hover:bg-red-50/50 text-red-glow shadow-lg px-4 py-2 text-sm sm:text-base"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        End Tournament
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Enhanced How to Play */}
          <div className="space-y-6">
            {/* How to Play Header */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-12 h-12 rounded-full glass-card glass-card-blue flex items-center justify-center shadow-lg">
                  <Target className="w-6 h-6 text-blue-glow" />
                </div>
                <h3 className="text-2xl font-bold text-theme-primary">How to Play</h3>
              </div>
              <p className="text-theme-secondary max-w-md mx-auto">
                Master the classic game with our interactive demo
              </p>
            </div>

            {/* Large Interactive Demo - No Box */}
            <div className="w-full max-w-lg mx-auto">
              <AnimatedTicTacToeExample />
            </div>

            {/* Simple Game Rules */}
            <div className="space-y-3">
              <h4 className="font-bold text-theme-primary text-center">Game Rules</h4>
              <div className="space-y-2 text-sm text-theme-secondary">
                <div className="flex items-start space-x-2">
                  <span className="text-blue-glow">1.</span>
                  <span>Players take turns placing X's and O's</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-purple-glow">2.</span>
                  <span>Get 3 in a row to win (horizontal, vertical, or diagonal)</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-emerald-glow">3.</span>
                  <span>In multiplayer, winner takes the prize pool</span>
                </div>
              </div>
            </div>
          </div>

          {/* Game Statistics */}
          <Card className="glass-card glass-card-emerald rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-theme-primary flex items-center text-2xl">
                <Trophy className="w-6 h-6 mr-3 text-emerald-glow" />
                Your Game Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Game Statistics Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="glass-card glass-card-white rounded-xl p-4">
                    <div className="text-3xl font-bold text-emerald-glow mb-1">{gameStats.wins}</div>
                    <div className="text-theme-secondary">Wins</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="glass-card glass-card-white rounded-xl p-4">
                    <div className="text-3xl font-bold text-red-glow mb-1">{gameStats.losses}</div>
                    <div className="text-theme-secondary">Losses</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="glass-card glass-card-white rounded-xl p-4">
                    <div className="text-3xl font-bold text-yellow-glow mb-1">{gameStats.draws}</div>
                    <div className="text-theme-secondary">Draws</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="glass-card glass-card-white rounded-xl p-4">
                    <div className="text-3xl font-bold text-purple-glow mb-1">{getCurrencySymbol()}{gameStats.earnings.toFixed(2)}</div>
                    <div className="text-theme-secondary">Total Earnings</div>
                  </div>
                </div>
              </div>

              {/* Win Rate */}
              <div className="text-center">
                <div className="glass-card glass-card-white rounded-xl p-4">
                  <div className="text-2xl font-bold text-cyan-glow mb-1">
                    {((gameStats.wins / (gameStats.wins + gameStats.losses + gameStats.draws)) * 100).toFixed(1)}%
                  </div>
                  <div className="text-theme-secondary">Win Rate</div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="space-y-3">
                <h4 className="font-bold text-theme-primary">Recent Activity</h4>
                <div className="space-y-2">
                  <div className="glass-card glass-card-white rounded-lg p-3 flex items-center justify-between">
                    <span className="text-theme-secondary">Last Game</span>
                    <Badge className="glass-card glass-card-emerald text-emerald-glow border-none">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Win
                    </Badge>
                  </div>
                  <div className="glass-card glass-card-white rounded-lg p-3 flex items-center justify-between">
                    <span className="text-theme-secondary">Games Today</span>
                    <span className="font-bold text-theme-primary">7</span>
                  </div>
                  <div className="glass-card glass-card-white rounded-lg p-3 flex items-center justify-between">
                    <span className="text-theme-secondary">Win Streak</span>
                    <span className="font-bold text-emerald-glow">3 🔥</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Signature Dialog */}
      <Dialog open={showSignatureDialog} onOpenChange={setShowSignatureDialog}>
        <DialogContent className="glass-card glass-card-purple border-purple-300/30 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-theme-primary flex items-center">
              <Wallet className="w-5 h-5 mr-2 text-purple-glow" />
              Connect Wallet
            </DialogTitle>
            <DialogDescription className="text-theme-secondary">
              Connect your Web3 wallet to participate in multiplayer tournaments and earn crypto rewards.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="glass-card glass-card-white rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-emerald-glow" />
                <span className="text-theme-primary font-medium">Secure Connection</span>
              </div>
              <p className="text-theme-secondary text-sm">
                Your wallet will be used for game transactions and prize distributions. We never access your private keys.
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button
                onClick={handleSignatureAccept}
                className="flex-1 btn-purple btn-glass text-white shadow-lg"
              >
                Connect Wallet
              </Button>
              <Button
                onClick={() => setShowSignatureDialog(false)}
                variant="outline"
                className="flex-1 glass-card border-gray-300/50 text-theme-secondary hover:bg-gray-50/50"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Agreement Dialog */}
      <Dialog open={showAgreementDialog} onOpenChange={setShowAgreementDialog}>
        <DialogContent className="glass-card glass-card-purple border-purple-300/30 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-theme-primary flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-purple-glow" />
              Game Agreement
            </DialogTitle>
            <DialogDescription className="text-theme-secondary">
              Accept the terms to start playing multiplayer tournaments.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="glass-card glass-card-white rounded-lg p-4 space-y-3">
              <ul className="text-theme-secondary text-sm space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-purple-glow">•</span>
                  <span>2% platform fee applies to multiplayer games</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-glow">•</span>
                  <span>Winners receive 98% of the prize pool</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-glow">•</span>
                  <span>All transactions are processed on {smartChain}</span>
                </li>
              </ul>
            </div>
            
            <div className="flex space-x-3">
              <Button
                onClick={handleAgreementAccept}
                className="flex-1 btn-purple btn-glass text-white shadow-lg"
              >
                Accept & Play
              </Button>
              <Button
                onClick={() => setShowAgreementDialog(false)}
                variant="outline"
                className="flex-1 glass-card border-gray-300/50 text-theme-secondary hover:bg-gray-50/50"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Wager Selection Dialog */}
      <Dialog open={showWagerDialog} onOpenChange={setShowWagerDialog}>
        <DialogContent className="glass-card glass-card-white rounded-3xl p-0 max-w-2xl sm:max-w-3xl lg:max-w-5xl border-none shadow-2xl">
          <DialogHeader className="p-4 sm:p-6 lg:p-8 pb-0">
            <DialogTitle className="text-xl sm:text-2xl lg:text-3xl font-bold text-rainbow-gradient text-center mb-2">
              🏆 Tournament Selection
            </DialogTitle>
            <DialogDescription className="text-theme-secondary text-sm sm:text-base lg:text-lg text-center max-w-2xl mx-auto">
              Choose your wager tier and compete for crypto prizes. Higher stakes, bigger rewards!
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-4 sm:p-6 lg:p-8 pt-2 sm:pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 max-w-6xl mx-auto">
              {wagerTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`relative glass-card cursor-pointer transition-all duration-300 rounded-2xl p-4 sm:p-5 lg:p-6 border-2 hover:scale-105 h-full flex flex-col min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] ${
                    tier.id === '1' ? 'glass-card-blue border-blue-400/50 hover:border-blue-400' :
                    tier.id === '2' ? 'glass-card-purple border-purple-400/50 hover:border-purple-400' :
                    'glass-card-emerald border-emerald-400/50 hover:border-emerald-400'
                  }`}
                  onClick={() => handleStartGame(tier.id)}
                >
                  {/* Most Popular Badge - Positioned at bottom */}
                  {tier.id === '2' && (
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 z-10">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 text-xs shadow-lg">
                        🔥 Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  {/* Header Icon */}
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center shadow-xl ${
                    tier.id === '1' ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
                    tier.id === '2' ? 'bg-gradient-to-br from-purple-400 to-purple-600' :
                    'bg-gradient-to-br from-emerald-400 to-emerald-600'
                  }`}>
                    <Crown className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  
                  {/* Tier Title */}
                  <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold text-center mb-3 sm:mb-4 ${
                    tier.id === '1' ? 'text-blue-glow' :
                    tier.id === '2' ? 'text-purple-glow' :
                    'text-emerald-glow'
                  }`}>
                    Tier {tier.id}
                  </h3>
                  
                  {/* Content - Flex grow to push badge to bottom */}
                  <div className="flex-grow flex flex-col">
                    {/* Wager Amount */}
                    <div className="text-center mb-4 sm:mb-5 lg:mb-6">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-theme-primary mb-1 sm:mb-2">
                        {getCurrencySymbol()}{tier.amount}
                      </div>
                      <div className="text-theme-secondary text-sm sm:text-base">Entry Fee</div>
                    </div>
                    
                    {/* Prize Breakdown */}
                    <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-5 lg:mb-6 flex-grow">
                      <div className="flex justify-between items-center">
                        <span className="text-theme-secondary text-sm sm:text-base">🏆 Win Prize:</span>
                        <span className="font-bold text-emerald-glow text-sm sm:text-base">{getCurrencySymbol()}{tier.prize}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-theme-secondary text-sm sm:text-base">🤝 Draw Rule:</span>
                        <span className="font-bold text-yellow-glow text-sm sm:text-base">Continue Playing</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-theme-secondary text-sm sm:text-base">💰 Platform Fee:</span>
                        <span className="font-bold text-theme-secondary text-sm sm:text-base">{getCurrencySymbol()}{tier.fee}</span>
                      </div>
                    </div>
                    
                    {/* Play Button */}
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartGame(tier.id);
                      }}
                      className={`w-full py-3 sm:py-4 text-white shadow-lg transition-all duration-300 text-sm sm:text-base lg:text-lg ${
                        tier.id === '1' ? 'btn-blue btn-glass' :
                        tier.id === '2' ? 'btn-purple btn-glass pulse-rainbow' :
                        'btn-emerald btn-glass'
                      }`}
                      size="lg"
                    >
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      Play Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Platform Rules Disclaimer */}
            <div className="text-center mt-4 sm:mt-6 lg:mt-8 space-y-2">
              <p className="text-xs sm:text-sm text-theme-secondary max-w-2xl mx-auto px-2">
                💡 <strong>2% Platform Fee</strong> is deducted from winnings. Example: Win {getCurrencySymbol()}{wagerTiers[1].amount} 
                → Receive {getCurrencySymbol()}{wagerTiers[1].prize} (Fee: {getCurrencySymbol()}{wagerTiers[1].fee})
              </p>
              <p className="text-xs sm:text-sm text-yellow-glow max-w-2xl mx-auto px-2">
                🎯 <strong>Draw Rule:</strong> Choose to rematch and keep playing, or quit and forfeit - no prizes for draws!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Draw Choice Dialog */}
      <Dialog open={showDrawChoiceDialog} onOpenChange={setShowDrawChoiceDialog}>
        <DialogContent className="glass-card glass-card-yellow border-yellow-300/30 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-theme-primary flex items-center">
              <Target className="w-5 h-5 mr-2 text-yellow-glow" />
              It's a Draw!
            </DialogTitle>
            <DialogDescription className="text-theme-secondary">
              The game ended in a draw. What would you like to do next?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="glass-card glass-card-white rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-yellow-glow" />
                <span className="text-theme-primary font-medium">No Winner This Round</span>
              </div>
              <p className="text-theme-secondary text-sm">
                {gameMode === 'practice' 
                  ? 'In practice mode, you can continue playing or return to the main menu.'
                  : 'In multiplayer mode, you can rematch to keep playing for the prize, or quit and forfeit your wager.'
                }
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button
                onClick={handleDrawRematch}
                className="flex-1 btn-emerald btn-glass text-white shadow-lg pulse-rainbow"
              >
                <Play className="w-4 h-4 mr-2" />
                Rematch
              </Button>
              <Button
                onClick={handleDrawQuit}
                variant="outline"
                className="flex-1 glass-card border-red-300/50 text-red-glow hover:bg-red-50/50"
              >
                <X className="w-4 h-4 mr-2" />
                Quit Game
              </Button>
            </div>
            
            {gameMode === 'multiplayer' && (
              <div className="text-center">
                <p className="text-xs text-theme-secondary">
                  💡 Rematch: Continue playing for the full prize • Quit: Forfeit your wager
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}