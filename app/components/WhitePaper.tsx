import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  FileText, 
  Coins, 
  Shield, 
  Zap,
  Globe,
  CheckCircle,
  Target,
  Gamepad2,
  Trophy,
  TrendingUp,
  Crown,
  Bot,
  Dice1,
  Sparkles
} from 'lucide-react';

export function WhitePaper() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card bg-gradient-to-r from-purple-100/30 to-blue-200/30 backdrop-blur-md border border-purple-300/20 rounded-xl p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-400 to-blue-600 flex items-center justify-center shadow-xl">
          <FileText className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-700 bg-clip-text text-transparent mb-4">
          Omcolorful Pulse White Paper
        </h1>
        
        <p className="text-xl text-clean-secondary mb-6 max-w-3xl mx-auto">
          A comprehensive overview of our Web3 gaming ecosystem, tokenomics, and the revolutionary play-to-earn platform.
        </p>
        
        <div className="flex items-center justify-center space-x-4">
          <Badge className="bg-purple-100 text-purple-700">
            Version 2.1
          </Badge>
          <Badge className="bg-blue-100 text-blue-700">
            Updated Dec 2024
          </Badge>
        </div>
      </div>

      {/* Table of Contents */}
      <Card className="card-clean bg-white">
        <CardHeader>
          <CardTitle className="text-clean-primary">Table of Contents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '1. Executive Summary',
              '2. Problem Statement', 
              '3. GameFi Solution',
              '4. Tokenomics',
              '5. Technology Stack',
              '6. Game Mechanics',
              '7. Roadmap',
              '8. Risk Assessment'
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50/50 cursor-pointer transition-colors">
                <CheckCircle className="w-4 h-4 text-purple-500" />
                <span className="text-clean-primary">{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Executive Summary */}
        <Card className="card-clean bg-white">
          <CardHeader>
            <CardTitle className="text-clean-primary flex items-center">
              <Target className="w-5 h-5 mr-2 text-purple-500" />
              Executive Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-clean-secondary">
              Omcolorful Pulse represents the next evolution in Web3 gaming, combining traditional gameplay mechanics 
              with blockchain-based rewards and true ownership of digital assets.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-purple-600 text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-clean-primary">Play-to-Earn Model</h4>
                  <p className="text-sm text-clean-secondary">Sustainable economic incentives for players</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-clean-primary">Cross-Chain Integration</h4>
                  <p className="text-sm text-clean-secondary">Multi-blockchain support for maximum accessibility</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-emerald-600 text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-clean-primary">Community Focus</h4>
                  <p className="text-sm text-clean-secondary">Player-driven platform evolution and engagement</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tokenomics */}
        <Card className="card-clean bg-pastel-green">
          <CardHeader>
            <CardTitle className="text-clean-primary flex items-center">
              <Coins className="w-5 h-5 mr-2 text-green-600" />
              Tokenomics Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-green-600 mb-1">OCP Token</div>
              <p className="text-sm text-clean-secondary">Omcolorful Pulse Token</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-clean-secondary">Total Supply</span>
                <span className="font-medium text-clean-primary">1,000,000,000 OCP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-clean-secondary">Circulating Supply</span>
                <span className="font-medium text-clean-primary">250,000,000 OCP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-clean-secondary">Current Price</span>
                <span className="font-medium text-green-600">$0.045</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-clean-secondary">Market Cap</span>
                <span className="font-medium text-clean-primary">$11.25M</span>
              </div>
            </div>

            <div className="pt-3 border-t border-green-300">
              <h4 className="font-medium text-green-700 mb-2">Token Allocation</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-clean-secondary">Gaming Rewards (40%)</span>
                  <span className="text-green-600">400M OCP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-clean-secondary">Development (25%)</span>
                  <span className="text-green-600">250M OCP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-clean-secondary">Community (20%)</span>
                  <span className="text-green-600">200M OCP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-clean-secondary">Team & Advisors (15%)</span>
                  <span className="text-green-600">150M OCP</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Technology Stack */}
      <Card className="card-clean bg-white">
        <CardHeader>
          <CardTitle className="text-clean-primary">Technology Stack</CardTitle>
          <p className="text-clean-secondary">Built on cutting-edge blockchain technology</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-blue-700 mb-2">Blockchain Layer</h3>
              <ul className="text-sm text-clean-secondary space-y-1">
                <li>• Ethereum Mainnet</li>
                <li>• Polygon Network</li>
                <li>• Binance Smart Chain</li>
                <li>• Layer 2 Solutions</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-green-700 mb-2">Smart Contracts</h3>
              <ul className="text-sm text-clean-secondary space-y-1">
                <li>• ERC-20 Token Standard</li>
                <li>• ERC-721 NFTs</li>
                <li>• Automated Market Maker</li>
                <li>• Gaming Contracts</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-purple-700 mb-2">Infrastructure</h3>
              <ul className="text-sm text-clean-secondary space-y-1">
                <li>• IPFS Storage</li>
                <li>• Decentralized Oracles</li>
                <li>• Web3 Authentication</li>
                <li>• Real-time Gaming</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>



      {/* Game Development Phases */}
      <Card className="card-clean bg-gradient-to-br from-violet-50 to-purple-50">
        <CardHeader className="text-center">
          <CardTitle className="text-clean-primary text-2xl mb-2">Game Development Phases</CardTitle>
          <p className="text-clean-secondary">Strategic rollout of our GameFi ecosystem on Cronos Smart Chain</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Phase 1 - Tic-Tac-Toe */}
          <div className="glass-card glass-card-purple p-6 rounded-xl">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Gamepad2 className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-violet-700">Phase 1: Tic-Tac-Toe (Pulse MVP)</h3>
                  <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Live
                  </Badge>
                </div>
                <p className="text-clean-secondary mb-3">Fun, fast entry game to showcase wagers</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-violet-500" />
                    <span className="text-clean-secondary">Smart contract betting</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-violet-500" />
                    <span className="text-clean-secondary">Instant payouts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-violet-500" />
                    <span className="text-clean-secondary">NFT win badges</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 2 - Raffle System */}
          <div className="glass-card glass-card-blue p-6 rounded-xl">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Dice1 className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-blue-700">Phase 2: Raffle System</h3>
                  <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                    Development
                  </Badge>
                </div>
                <p className="text-clean-secondary mb-3">Simple high-engagement game of chance</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <span className="text-clean-secondary">On-chain randomization (VRF/Chainlink)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coins className="w-4 h-4 text-blue-500" />
                    <span className="text-clean-secondary">Pooled tickets</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-blue-500" />
                    <span className="text-clean-secondary">NFT prize draws</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 3 - Sports Betting */}
          <div className="glass-card glass-card-emerald p-6 rounded-xl">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-emerald-700">Phase 3: Sports Betting (AI-Integrated)</h3>
                  <Badge className="bg-cyan-100 text-cyan-700 border-cyan-200">
                    Planning
                  </Badge>
                </div>
                <p className="text-clean-secondary mb-3">Real-world betting with data-driven edge</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-emerald-500" />
                    <span className="text-clean-secondary">Oracles for match data</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coins className="w-4 h-4 text-emerald-500" />
                    <span className="text-clean-secondary">Liquidity pools</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-emerald-500" />
                    <span className="text-clean-secondary">AI-assisted predictions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 4 - Chess */}
          <div className="glass-card glass-card-yellow p-6 rounded-xl">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-yellow-700">Phase 4: Chess</h3>
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    Future
                  </Badge>
                </div>
                <p className="text-clean-secondary mb-3">Strategic skill-based game with global appeal</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-yellow-600" />
                    <span className="text-clean-secondary">On-chain Elo ratings</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coins className="w-4 h-4 text-yellow-600" />
                    <span className="text-clean-secondary">Staking tiers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-yellow-600" />
                    <span className="text-clean-secondary">NFT skins/pieces</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase Timeline */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-200/30">
            <h4 className="text-lg font-bold text-clean-primary mb-4 text-center">Development Timeline</h4>
            <div className="flex items-center justify-between space-x-4 text-sm">
              <div className="text-center flex-1">
                <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-2"></div>
                <p className="font-medium text-emerald-700">Q4 2024</p>
                <p className="text-clean-muted">Phase 1 Complete</p>
              </div>
              <div className="h-px bg-gradient-to-r from-emerald-500 to-blue-500 flex-1"></div>
              <div className="text-center flex-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-2"></div>
                <p className="font-medium text-blue-700">Q1 2025</p>
                <p className="text-clean-muted">Phase 2 Launch</p>
              </div>
              <div className="h-px bg-gradient-to-r from-blue-500 to-emerald-500 flex-1"></div>
              <div className="text-center flex-1">
                <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto mb-2"></div>
                <p className="font-medium text-emerald-700">Q2 2025</p>
                <p className="text-clean-muted">Phase 3 Beta</p>
              </div>
              <div className="h-px bg-gradient-to-r from-emerald-500 to-yellow-500 flex-1"></div>
              <div className="text-center flex-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-2"></div>
                <p className="font-medium text-yellow-700">Q3 2025</p>
                <p className="text-clean-muted">Phase 4 Preview</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>


    </div>
  );
}