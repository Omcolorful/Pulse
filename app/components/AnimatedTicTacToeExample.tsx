import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

type AnimationPlayer = 'X' | 'O' | null;
type AnimationBoard = AnimationPlayer[];

interface AnimatedTicTacToeExampleProps {
  className?: string;
}

export function AnimatedTicTacToeExample({ className = '' }: AnimatedTicTacToeExampleProps) {
  const [animationBoard, setAnimationBoard] = useState<AnimationBoard>(Array(9).fill(null));
  const [animationStep, setAnimationStep] = useState(0);
  const [winningLine, setWinningLine] = useState<number[]>([]);

  // Animation sequence: shows a game that results in X winning with top row
  const animationSequence = [
    { index: 4, player: 'X' as const }, // X takes center
    { index: 0, player: 'O' as const }, // O takes top-left
    { index: 1, player: 'X' as const }, // X takes top-center
    { index: 8, player: 'O' as const }, // O takes bottom-right
    { index: 2, player: 'X' as const }, // X takes top-right (wins!)
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (animationStep < animationSequence.length) {
        const move = animationSequence[animationStep];
        setAnimationBoard(prev => {
          const newBoard = [...prev];
          newBoard[move.index] = move.player;
          return newBoard;
        });

        // Check for winning line after the last move
        if (animationStep === animationSequence.length - 1) {
          setWinningLine([0, 1, 2]); // Top row winning line
        }

        setAnimationStep(prev => prev + 1);
      } else {
        // Reset animation after a pause
        setTimeout(() => {
          setAnimationBoard(Array(9).fill(null));
          setAnimationStep(0);
          setWinningLine([]);
        }, 2000);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [animationStep]);

  const getCellContent = (cell: AnimationPlayer, index: number) => {
    if (!cell) return null;
    
    const isWinningCell = winningLine.includes(index);
    
    return (
      <motion.span
        initial={{ scale: 0, rotate: -180 }}
        animate={{ 
          scale: 1, 
          rotate: 0,
          color: isWinningCell ? '#10b981' : (cell === 'X' ? '#ec4899' : '#3b82f6')
        }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 20,
          color: { duration: 0.5, delay: 0.5 }
        }}
        className={`text-2xl font-bold ${
          cell === 'X' ? 'text-pink-500' : 'text-blue-500'
        } ${isWinningCell ? 'text-emerald-500' : ''}`}
      >
        {cell}
      </motion.span>
    );
  };

  return (
    <div className={`max-w-48 mx-auto ${className}`}>
      {/* Animation Label */}
      <div className="text-center mb-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-clean-secondary"
        >
          {animationStep === 0 && "Watch: X wins with 3 in a row!"}
          {animationStep > 0 && animationStep < animationSequence.length && `Move ${animationStep}/${animationSequence.length}`}
          {animationStep === animationSequence.length && winningLine.length > 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-emerald-600 font-bold"
            >
              🎉 X Wins! 🎉
            </motion.span>
          )}
        </motion.div>
      </div>

      {/* Animated Tic-Tac-Toe Grid */}
      <div className="grid grid-cols-3 gap-1.5 relative">
        {animationBoard.map((cell, index) => (
          <motion.div
            key={index}
            className={`aspect-square cell-clean bg-gradient-to-br from-violet-50/30 to-blue-50/30 flex items-center justify-center relative ${
              winningLine.includes(index) ? 'bg-emerald-50 border-emerald-300' : ''
            }`}
            animate={{
              borderColor: winningLine.includes(index) ? '#10b981' : undefined,
              backgroundColor: winningLine.includes(index) ? 'rgba(16, 185, 129, 0.1)' : undefined
            }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {getCellContent(cell, index)}
            
            {/* Winning line overlay */}
            {winningLine.includes(index) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, duration: 0.3 }}
                className="absolute inset-0 border-2 border-emerald-400 rounded bg-emerald-100/20"
              />
            )}
          </motion.div>
        ))}
        
        {/* Winning line animation */}
        {winningLine.length > 0 && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
            className="absolute top-1/6 left-0 right-0 h-0.5 bg-emerald-400 origin-left"
            style={{ transformOrigin: 'left center' }}
          />
        )}
      </div>

      {/* Progress dots */}
      <div className="flex justify-center space-x-1.5 mt-3">
        {animationSequence.map((_, index) => (
          <motion.div
            key={index}
            className={`w-1.5 h-1.5 rounded-full ${
              index < animationStep ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            animate={{
              backgroundColor: index < animationStep ? '#3b82f6' : '#d1d5db',
              scale: index === animationStep - 1 ? 1.2 : 1
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}