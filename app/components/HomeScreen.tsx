import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Gamepad2,
  Trophy,
  Zap,
  Play,
  Star,
  Users,
  Target,
  Crown,
  Gift,
  Sparkles,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface HomeScreenProps {
  currency?: string;
  onNavigate?: (tab: string) => void;
}

export function HomeScreen({ currency = 'OCP', onNavigate }: HomeScreenProps) {
  const getCurrencySymbol = () => {
    switch (currency) {
      case 'CRO': return 'CRO';
      case 'SOL': return 'SOL';
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return '$';
    }
  };

  const features = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Compete & Win",
      description: "Challenge players worldwide",
      color: "text-yellow-glow"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Matches",
      description: "Quick Start gameplay",
      color: "text-blue-glow"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Practice Mode",
      description: "Hone your skills",
      color: "text-emerald-glow"
    }
  ];

  const prizePool = [
    { tier: "$10", description: "Entry Level", multiplier: "2x", color: "emerald" },
    { tier: "$30", description: "Intermediate", multiplier: "5x", color: "purple" },
    { tier: "$50", description: "Pro Level", multiplier: "10x", color: "orange" }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Clean Hero Section with Soft Pastel Background */}
      <div className="card-clean rounded-2xl md:rounded-3xl overflow-hidden">
        {/* Mobile: Single column with soft pastel background */}
        <div className="block md:hidden">
          <div className="relative min-h-[350px] p-4 flex flex-col justify-center">
            {/* Soft Pastel Background for Mobile */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1635829771690-f2323d3bfea7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGdhbWluZyUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTgzMjE2NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gaming Interface"
                className="w-full h-full object-cover opacity-20"
              />
              {/* Soft Pastel Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-100/80 via-sky-100/70 to-emerald-100/80"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/40"></div>
            </div>
            
            {/* Clear Mobile Content */}
            <div className="relative z-10 text-center space-y-3">
              <h1 className="text-2xl font-bold leading-tight">
                <span className="text-violet-600 drop-shadow-sm">Web3 Gaming</span>
                <br />
                <span className="text-slate-800 drop-shadow-sm">Reimagined</span>
              </h1>
              
              <p className="text-slate-700 text-sm max-w-sm mx-auto">
                Play Tic-Tac-Toe. Compete globally. Win crypto rewards.
              </p>
              
              <Button 
                onClick={() => onNavigate?.('tictactoe')}
                className="w-full btn-pastel-purple px-6 py-2"
              >
                <Play className="w-4 h-4 mr-2" />
                Play TicTacToe
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop: Two column layout with soft pastels */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-0 min-h-[350px]">
          {/* Clean Content Section - Desktop */}
          <div className="flex flex-col justify-center p-6 lg:p-8 bg-white">
            <div className="space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                  <span className="text-violet-600">Web3 Gaming</span>
                  <br />
                  <span className="text-slate-800">Reimagined</span>
                </h1>
                <p className="text-base text-slate-600">
                  Play Tic-Tac-Toe. Compete globally. Win crypto rewards.
                </p>
              </div>
              
              <Button 
                onClick={() => onNavigate?.('tictactoe')}
                className="btn-pastel-purple px-6 py-2 w-fit"
              >
                <Play className="w-4 h-4 mr-2" />
                Play TicTacToe
              </Button>
            </div>
          </div>

          {/* Soft Pastel Image Section - Desktop */}
          <div className="relative rounded-r-3xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1635829771690-f2323d3bfea7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGdhbWluZyUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTgzMjE2NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Gaming Interface"
              className="w-full h-full object-cover opacity-25"
            />
            {/* Layered Soft Pastel Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-200/60 via-sky-200/50 to-emerald-200/60"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-100/40 via-amber-100/30 to-cyan-100/40"></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-white/50 via-transparent to-white/30"></div>
          </div>
        </div>
      </div>

      {/* Clean Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {features.map((feature, index) => (
          <div key={index} className="card-clean p-3 text-center">
            <div className="mx-auto w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 mb-2">
              {feature.icon}
            </div>
            <h4 className="font-bold text-clean-primary text-sm mb-1">{feature.title}</h4>
            <p className="text-xs text-clean-secondary">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Clean Prize Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {prizePool.map((pool, index) => (
          <div key={index} className="card-clean p-4 text-center">
            <div className={`text-xl font-bold mb-1 ${
              pool.color === 'purple' ? 'text-violet-600' : 
              pool.color === 'emerald' ? 'text-emerald-600' : 
              'text-orange-600'
            }`}>
              {pool.tier}
            </div>
            <div className="text-clean-secondary text-xs mb-3">{pool.description}</div>
            
            <Button 
              onClick={() => onNavigate?.('tictactoe')}
              className={`w-full text-xs py-2 ${
                pool.color === 'purple' ? 'btn-pastel-purple' : 
                pool.color === 'emerald' ? 'btn-pastel-green' : 
                'btn-pastel-yellow'
              }`}
            >
              <Play className="w-3 h-3 mr-1" />
              Play Now
            </Button>
          </div>
        ))}
      </div>

      {/* Clean Call-to-Action */}
      <div className="card-clean p-4 md:p-6 text-center bg-gradient-to-br from-violet-50 to-sky-50">
        <h3 className="text-xl font-bold text-violet-600 mb-3">
          Ready to Play?
        </h3>
        
        <Button 
          onClick={() => onNavigate?.('tictactoe')}
          className="btn-pastel-purple px-6 py-2"
        >
          <Play className="w-4 h-4 mr-2" />
          Start TicTacToe
        </Button>
        
        {/* Clean Trust Badges */}
        <div className="flex justify-center gap-3 mt-3 text-xs text-clean-secondary">
          <span className="flex items-center">
            <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
            Secure
          </span>
          <span className="flex items-center">
            <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
            Instant
          </span>
          <span className="flex items-center">
            <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
            Fair
          </span>
        </div>
      </div>
    </div>
  );
}