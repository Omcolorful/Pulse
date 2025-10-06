import { useState, useEffect } from 'react';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Gamepad2, 
  Target,
  X,
  Crown,
  Sparkles,
  Loader2
} from 'lucide-react';
const omcolorfulLogo = "/assets/84a24289559735068ca68f34c3def0beeb5b1abf.png";
const cronosHeroImage = "/assets/860e6998d05ec8fd619113f875b524792505766d.png";
const colorfulLogo = "/assets/d6450e794570a5f953f2dca9524076030534defc.png";


interface GameLoadingScreenProps {
  onLoadingComplete: () => void;
  gameMode: 'practice' | 'multiplayer';
  selectedTier?: string;
  currency?: string;
  onExit?: () => void;
}

export function GameLoadingScreen({ 
  onLoadingComplete, 
  gameMode, 
  selectedTier,
  currency = 'USD',
  onExit
}: GameLoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  const getCurrencySymbol = () => {
    switch (currency) {
      case 'CRO': return 'CRO';
      case 'SOL': return 'SOL';
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return 'OCP';
    }
  };

  const tips = gameMode === 'practice' 
    ? [
        "🎯 Use practice mode to master winning patterns!",
        "🧠 Think ahead - plan your next 2-3 moves",
        "⚡ Corner positions give you the best advantage",
        "🎮 Practice makes perfect - play unlimited games",
        "🏆 Master the fundamentals before competing for rewards"
      ]
    : [
        "🏆 Strategic thinking leads to victory!",
        "💰 Winners take the full prize pool",
        "⚡ Quick decisions can make the difference",
        "🎯 Control the center for maximum options",
        "🚀 Good luck in your tournament!"
      ];

  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const totalDuration = 3000; // 3 seconds
    let startTime = Date.now();

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      if (elapsed >= totalDuration) {
        clearInterval(progressTimer);
        setTimeout(() => {
          onLoadingComplete();
        }, 200);
      }
    }, 50);

    // Cycle through tips
    const tipTimer = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % tips.length);
    }, 1000);

    return () => {
      clearInterval(progressTimer);
      clearInterval(tipTimer);
    };
  }, [onLoadingComplete, tips.length]);

  return (
    <div className="fixed inset-0 z-50 min-h-screen bg-primary-theme text-theme-primary relative overflow-hidden floating-orbs">
      {/* Enhanced Glass Background */}
      <div className="absolute inset-0 bg-overlay-theme"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.12),transparent_60%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(59,130,246,0.10),transparent_60%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.08),transparent_60%)]"></div>
      
      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 rounded-full opacity-40 animate-float ${
              i % 4 === 0 ? 'bg-purple-400' :
              i % 4 === 1 ? 'bg-blue-400' :
              i % 4 === 2 ? 'bg-emerald-400' : 'bg-yellow-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      {/* Exit Button */}
      {onExit && (
        <button
          onClick={onExit}
          className="fixed top-4 right-4 z-[60] w-10 h-10 glass-card glass-card-pink rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 cursor-pointer shadow-xl"
          aria-label="Exit Loading Screen"
        >
          <X className="w-4 h-4 text-pink-glow group-hover:scale-110 transition-transform" />
        </button>
      )}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
        
        {/* Logo Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 rounded-full glass-card glass-card-purple shadow-2xl overflow-hidden pulse-rainbow flex items-center justify-center">
            <img 
              src={omcolorfulLogo} 
              alt="Omcolorful Pulse Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl text-rainbow-gradient mb-4">
            Omcolorful Pulse
          </h1>
          <div className="flex items-center justify-center space-x-3">
            <Badge className="glass-card glass-card-blue text-blue-glow border-none px-3 py-1">
              <Gamepad2 className="w-3 h-3 mr-1" />
              Tic-Tac-Toe
            </Badge>
            <Badge className={`glass-card border-none px-3 py-1 ${
              gameMode === 'practice' 
                ? 'glass-card-cyan text-cyan-glow' 
                : 'glass-card-purple text-purple-glow'
            }`}>
              {gameMode === 'practice' ? (
                <>
                  <Target className="w-3 h-3 mr-1" />
                  Practice
                </>
              ) : (
                <>
                  <Crown className="w-3 h-3 mr-1" />
                  Multiplayer
                </>
              )}
            </Badge>
          </div>
        </div>

        {/* Loading Section */}
        <div className="w-full max-w-md mx-auto mb-8">
          <div className="glass-card glass-card-white rounded-2xl p-6 shadow-xl">
            
            {/* Initializing Text */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <Loader2 className="w-6 h-6 text-purple-glow animate-spin" />
                <h3 className="text-xl text-theme-primary">Initializing Game...</h3>
              </div>
              <p className="text-theme-secondary text-sm">
                Setting up your {gameMode} experience
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-theme-secondary text-sm">Loading Progress</span>
                <span className="text-purple-glow text-sm">{Math.round(progress)}%</span>
              </div>
              <div className="glass-card rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 transition-all duration-300 relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Tips Section */}
            <div className="glass-card glass-card-yellow rounded-xl p-4">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Sparkles className="w-4 h-4 text-yellow-glow" />
                <span className="text-yellow-glow text-sm">Pro Tip</span>
              </div>
              <p className="text-theme-secondary text-sm text-center min-h-[2.5rem] flex items-center justify-center">
                {tips[currentTip]}
              </p>
            </div>
          </div>
        </div>

        {/* Simple Status */}
        <div className="text-center">
          <p className="text-theme-muted text-xs">
            Preparing your gaming experience...
          </p>
        </div>
      </div>

      {/* Simplified Animation Styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}