import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Play, 
  Users, 
  Coins, 
  Star, 
  Zap,
  Trophy,
  TrendingUp
} from 'lucide-react';

interface Game {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  players: number;
  reward: string;
  rating: number;
  isHot: boolean;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const games: Game[] = [
  {
    id: '1',
    title: 'Neon Warriors',
    description: 'Battle in a cyberpunk world and earn crypto rewards',
    image: 'https://images.unsplash.com/photo-1605134513573-384dcf99a44c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBuZW9uJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU3MTIzNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Action',
    players: 1247,
    reward: '50-200 GFT',
    rating: 4.8,
    isHot: true,
    difficulty: 'Medium'
  },
  {
    id: '2',
    title: 'Crypto Arcade',
    description: 'Classic arcade games with blockchain integration',
    image: 'https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRybyUyMGFyY2FkZSUyMGdhbWV8ZW58MXx8fHwxNzU3MTEwMTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Arcade',
    players: 892,
    reward: '10-100 GFT',
    rating: 4.5,
    isHot: false,
    difficulty: 'Easy'
  },
  {
    id: '3',
    title: 'Blockchain Legends',
    description: 'Strategic card game with NFT collectibles',
    image: 'https://images.unsplash.com/photo-1694219782948-afcab5c095d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTcwNTM0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Strategy',
    players: 2156,
    reward: '100-500 GFT',
    rating: 4.9,
    isHot: true,
    difficulty: 'Hard'
  }
];

export function GamesPanel() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card bg-gradient-to-r from-orange-100/30 to-orange-200/30 backdrop-blur-md border border-orange-300/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-orange-800">Featured Games</h2>
            <p className="text-gray-600 mt-1">Play, earn, and compete in Web3 games</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-orange-100 text-orange-700">
              <TrendingUp className="w-3 h-3 mr-1" />
              24 Active
            </Badge>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">1,247</div>
            <div className="text-sm text-gray-600">Total Players</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">$12,450</div>
            <div className="text-sm text-gray-600">Total Rewards</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">24h</div>
            <div className="text-sm text-gray-600">Avg Session</div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <Card key={game.id} className="glass-card bg-white/10 backdrop-blur-md border border-orange-300/20 hover:border-orange-400/40 transition-all duration-300 hover:shadow-xl group overflow-hidden">
            <div className="relative">
              <ImageWithFallback
                src={game.image}
                alt={game.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Overlay badges */}
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                {game.isHot && (
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    <Zap className="w-3 h-3 mr-1" />
                    Hot
                  </Badge>
                )}
                <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">
                  {game.category}
                </Badge>
              </div>

              <div className="absolute top-3 right-3">
                <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-white text-xs font-medium">{game.rating}</span>
                </div>
              </div>
            </div>

            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-orange-800">{game.title}</CardTitle>
              <p className="text-gray-600 text-sm">{game.description}</p>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Game stats */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <Users className="w-4 h-4 mr-1" />
                  {game.players.toLocaleString()}
                </div>
                <div className="flex items-center text-orange-600">
                  <Coins className="w-4 h-4 mr-1" />
                  {game.reward}
                </div>
              </div>

              {/* Difficulty */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Difficulty:</span>
                <Badge 
                  variant={game.difficulty === 'Easy' ? 'secondary' : game.difficulty === 'Medium' ? 'outline' : 'destructive'}
                  className="text-xs"
                >
                  {game.difficulty}
                </Badge>
              </div>

              {/* Action buttons */}
              <div className="flex space-x-2 pt-2">
                <Button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                  <Play className="w-4 h-4 mr-2" />
                  Play Now
                </Button>
                <Button variant="outline" size="icon" className="border-orange-300 hover:bg-orange-100">
                  <Trophy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" className="border-orange-300 hover:bg-orange-100 text-orange-700">
          Load More Games
        </Button>
      </div>
    </div>
  );
}