import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  Trophy,
  Target,
  Calendar
} from 'lucide-react';

export function Portfolio() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card bg-gradient-to-r from-orange-100/30 to-orange-200/30 backdrop-blur-md border border-orange-300/20 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-orange-800 mb-2">Portfolio Overview</h2>
        <p className="text-gray-600">Track your earnings, achievements, and gaming progress</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card bg-white/10 backdrop-blur-md border border-orange-300/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Balance</p>
                <p className="text-2xl font-bold text-orange-600">$1,234.56</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">+12.5% this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-white/10 backdrop-blur-md border border-green-300/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Earnings</p>
                <p className="text-2xl font-bold text-green-600">$45.32</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <Coins className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">+8.2% vs yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-white/10 backdrop-blur-md border border-blue-300/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Games Won</p>
                <p className="text-2xl font-bold text-blue-600">47</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm">
              <span className="text-blue-600">Win rate: 78%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-white/10 backdrop-blur-md border border-purple-300/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Global Rank</p>
                <p className="text-2xl font-bold text-purple-600">#47</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">Up 3 positions</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="glass-card bg-white/10 backdrop-blur-md border border-orange-300/20">
        <CardHeader>
          <CardTitle className="text-orange-800">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                game: 'Neon Warriors',
                amount: '+$12.50',
                type: 'Win Reward',
                time: '2 hours ago',
                positive: true
              },
              {
                game: 'Crypto Arcade',
                amount: '+$8.25',
                type: 'Achievement',
                time: '4 hours ago',
                positive: true
              },
              {
                game: 'Blockchain Legends',
                amount: '-$5.00',
                type: 'Entry Fee',
                time: '1 day ago',
                positive: false
              },
              {
                game: 'Tournament Prize',
                amount: '+$50.00',
                type: 'Prize Pool',
                time: '2 days ago',
                positive: true
              }
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.positive 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.positive ? (
                      <TrendingUp className="w-5 h-5" />
                    ) : (
                      <TrendingDown className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{transaction.game}</p>
                    <p className="text-sm text-gray-600">{transaction.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    transaction.positive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount}
                  </p>
                  <p className="text-sm text-gray-500">{transaction.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card bg-white/10 backdrop-blur-md border border-orange-300/20">
          <CardHeader>
            <CardTitle className="text-orange-800">Achievement Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">First Win</span>
                <Badge className="bg-green-100 text-green-800">Completed</Badge>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Win Streak (7/10)</span>
                <span className="text-sm text-gray-600">70%</span>
              </div>
              <Progress value={70} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Tournament Champion (2/5)</span>
                <span className="text-sm text-gray-600">40%</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Crypto Collector (15/25)</span>
                <span className="text-sm text-gray-600">60%</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-white/10 backdrop-blur-md border border-orange-300/20">
          <CardHeader>
            <CardTitle className="text-orange-800">Gaming Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Playtime</span>
              <span className="font-medium">47.5 hours</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Games Played</span>
              <span className="font-medium">156</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Win Rate</span>
              <span className="font-medium text-green-600">78%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Favorite Game</span>
              <span className="font-medium">Neon Warriors</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Best Streak</span>
              <span className="font-medium">12 wins</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Member Since</span>
              <span className="font-medium">Jan 2024</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}