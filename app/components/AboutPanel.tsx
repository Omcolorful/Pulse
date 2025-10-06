import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { TeamMemberModal } from './TeamMemberModal';

const omcolorfulLogo = "/assets/84a24289559735068ca68f34c3def0beeb5b1abf.png";
const cronosHeroImage = "/assets/860e6998d05ec8fd619113f875b524792505766d.png";
const colorfulILogo = "/assets/d6450e794570a5f953f2dca9524076030534defc.png";


import { 
  Shield, 
  Zap, 
  Globe, 
  Users, 
  Coins,
  Trophy,
  Star,
  ArrowRight,
  CheckCircle,
  Heart,
  Target,
  TrendingUp,
  Lock,
  Eye,
  Gamepad2,
  Blocks,
  Banknote,
  Sparkles,
  Rocket,
  Play,
  User,
  Code,
  Palette,
  UserCheck,
  Laptop,
  PenTool
} from 'lucide-react';

interface AboutPanelProps {
  onTabChange?: (tab: string) => void;
}

export function AboutPanel({ onTabChange }: AboutPanelProps) {
  const [selectedTeamMember, setSelectedTeamMember] = useState<typeof teamMembers[0] | null>(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  const handleTeamMemberClick = (member: typeof teamMembers[0]) => {
    setSelectedTeamMember(member);
    setIsTeamModalOpen(true);
  };
  const keyFeatures = [
    {
      icon: <Gamepad2 className="w-6 h-6" />,
      title: "Simple, Fun Games",
      description: "Classic games reimagined for Web3 with intuitive gameplay",
      color: "purple"
    },
    {
      icon: <Blocks className="w-6 h-6" />,
      title: "Cronos Smart Chain",
      description: "Built on the fast, secure Cronos ecosystem with low fees",
      color: "blue"
    },
    {
      icon: <Banknote className="w-6 h-6" />,
      title: "Own, Wager & Win",
      description: "Players don't just play - they own assets and earn rewards",
      color: "emerald"
    }
  ];

  const ecosystemFeatures = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Cronos Security",
      description: "Leveraging Cronos Smart Chain's proven security model"
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: "Cronos Transparency",
      description: "All transactions visible on Cronos blockchain explorer"
    },
    {
      icon: <Lock className="w-5 h-5" />,
      title: "Cronos Network",
      description: "Built on Cronos' robust decentralized infrastructure"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Cronos Speed",
      description: "Fast transactions and low fees on Cronos Smart Chain"
    }
  ];

  const roadmapItems = [
    {
      phase: "Phase 1",
      title: "Web3 Tic-Tac-Toe Beta",
      description: "Our beta testbed with wagering capabilities",
      status: "Live",
      color: "emerald"
    },
    {
      phase: "Phase 2", 
      title: "GameFi Ecosystem Expansion",
      description: "Multiple games and NFT integration",
      status: "Development",
      color: "purple"
    },
    {
      phase: "Phase 3",
      title: "Crypto Fund Utilization",
      description: "Tap into billions in unused crypto funds",
      status: "Planning",
      color: "cyan"
    }
  ];

  const teamMembers = [
    {
      role: "Project Manager",
      name: "Alex Chen",
      description: "Leading the vision and strategy for our Web3 gaming platform",
      qualities: ["Strategic Vision", "Team Leadership", "Product Development"],
      color: "purple",
      image: "https://images.unsplash.com/photo-1659205397817-714b8da8fdc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhYnN0cmFjdCUyMHB1cnBsZXxlbnwxfHx8fDE3NTk1NjkzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      personalNote: "Gaming isn't just entertainment—it's the future of digital interaction. Let's build something amazing together!"
    },
    {
      role: "Developer",
      name: "Jordan Smith",
      description: "Building the technical foundation for our Web3 gaming platform",
      qualities: ["Smart Contracts", "React Development", "Cronos Integration"],
      color: "blue",
      image: "https://images.unsplash.com/photo-1704121113037-5d3557a72423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhYnN0cmFjdCUyMGJsdWV8ZW58MXx8fHwxNzU5NTY5MzA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      personalNote: "Clean code, beautiful UX, and decentralized magic—that's what gets me up in the morning!"
    },
    {
      role: "Designer",
      name: "Riley Morgan",
      description: "Crafting beautiful, intuitive experiences for Web3 gaming",
      qualities: ["Glass Morphism", "UX/UI Design", "Brand Identity"],
      color: "emerald",
      image: "https://images.unsplash.com/photo-1662195472063-915fff1e6ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhYnN0cmFjdCUyMGdyZWVufGVufDF8fHx8MTc1OTU2OTMxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      personalNote: "Great design is invisible—until it makes someone smile. That's what I'm here to create!"
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Hero Section - Meet the Team First */}
      <div className="card-clean rounded-2xl md:rounded-3xl overflow-hidden">
        <div className="p-6 md:p-8 bg-gradient-to-br from-violet-50 via-white to-cyan-50">
          <div className="text-center space-y-6 max-w-5xl mx-auto">
            {/* Hero Title */}
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg overflow-hidden">
                  <img 
                    src={colorfulILogo} 
                    alt="Omcolorful Glass I Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <Badge className="bg-violet-100 text-violet-600 border-violet-200 px-4 py-2">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Meet Our Team
                </Badge>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-violet-600">Building the Future</span>
                <br />
                <span className="text-slate-800">of Web3 Gaming</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Meet the passionate team behind <span className="text-violet-600 font-semibold">Omcolorful Pulse</span> — 
                a dedicated group building the next generation of GameFi experiences on Cronos Smart Chain.
              </p>
            </div>

            {/* Team Grid - Hero Focus */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {teamMembers.map((member, index) => (
                <div key={index} className="card-clean p-6 text-center hover:shadow-xl transition-all duration-300 group cursor-pointer bg-white/80"
                     onClick={() => handleTeamMemberClick(member)}>
                  <div className="space-y-5">
                    {/* Large Profile Image for Hero */}
                    <div className="mx-auto group-hover:scale-105 transition-transform duration-300">
                      <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl mx-auto group-hover:shadow-2xl transition-all duration-300">
                        <ImageWithFallback
                          src={member.image}
                          alt={`${member.name} profile`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Subtle hover effect */}
                      <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <div className="text-xs text-violet-600 font-medium">
                          Click to learn more
                        </div>
                      </div>
                    </div>
                    
                    {/* Member Info - Enhanced for Hero */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-xl font-bold text-clean-primary">{member.name}</h3>
                        <p className="text-sm text-violet-600 font-medium">{member.role}</p>
                      </div>
                      
                      <p className="text-sm text-clean-secondary leading-relaxed px-2">
                        {member.description}
                      </p>
                      
                      {/* Enhanced Qualities Display */}
                      <div className="pt-3 mt-4 border-t border-gray-100">
                        <div className="flex flex-wrap justify-center gap-2">
                          {member.qualities.map((quality, qIndex) => (
                            <span key={qIndex} className={`text-xs px-3 py-1 rounded-full ${
                              member.color === 'purple' ? 'bg-violet-100 text-violet-600' :
                              member.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                              'bg-emerald-100 text-emerald-600'
                            }`}>
                              {quality}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Team Values */}
            <div className="mt-12 pt-8 border-t border-violet-200">
              <h3 className="text-2xl font-bold text-clean-primary mb-6">Our Values</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 text-violet-600" />
                  </div>
                  <h4 className="font-bold text-clean-primary">Passion-Driven</h4>
                  <p className="text-sm text-clean-secondary">We believe in what we're building</p>
                </div>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-clean-primary">Community-First</h4>
                  <p className="text-sm text-clean-secondary">Players are at the center of everything</p>
                </div>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                    <Target className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="font-bold text-clean-primary">Innovation-Focused</h4>
                  <p className="text-sm text-clean-secondary">Always pushing boundaries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Overview Section */}
      <div className="card-clean rounded-2xl md:rounded-3xl overflow-hidden">
        <div className="block md:hidden">
          <div className="relative min-h-[350px] p-4 flex flex-col justify-center">
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img
                src={cronosHeroImage}
                alt="Cronos Glass UI Logo"
                className="w-full h-full object-cover blur-md lg:blur-none"
              />
            </div>
            
            <div className="relative z-10 text-center space-y-3">
              <h2 className="text-2xl font-bold leading-tight">
                <span className="text-white drop-shadow-2xl lg:drop-shadow-lg shadow-black/80">About</span>
                <br />
                <span className="text-white drop-shadow-2xl lg:drop-shadow-lg shadow-black/80">Omcolorful Pulse</span>
              </h2>
              
              <p className="text-white/90 text-sm max-w-sm mx-auto drop-shadow-xl lg:drop-shadow-md shadow-black/70">
                Building the next generation of Web3 GameFi experiences
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 md:gap-0 min-h-[350px]">
          <div className="flex flex-col justify-center p-6 lg:p-8 bg-white">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <Badge className="bg-violet-100 text-violet-600 border-violet-200 px-3 py-1">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Web3 GameFi Platform
                </Badge>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                  <span className="text-violet-600">About</span>
                  <br />
                  <span className="text-slate-800">Omcolorful Pulse</span>
                </h2>
                <p className="text-base text-slate-600">
                  Building the next generation of Web3 GameFi experiences on Cronos Smart Chain — a platform where simple, fun games meet the power of the Cronos ecosystem.
                </p>
              </div>
            </div>
          </div>

          <div className="relative rounded-r-3xl overflow-hidden">
            <img
              src={cronosHeroImage}
              alt="Cronos Glass UI Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Our Vision */}
      <div className="card-clean p-6 md:p-8 bg-gradient-to-br from-sky-50 to-cyan-50">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="w-8 h-8 text-sky-600" />
            <h2 className="text-2xl md:text-3xl font-bold text-clean-primary">Our Vision</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-lg text-clean-secondary leading-relaxed">
              At Omcolorful, our vision is to build the next generation of Web3 GameFi experiences on the <span className="text-blue-600 font-semibold">Cronos Smart Chain</span>. We believe great ideas start with small, dedicated teams. Our aim is to create a platform where players don't just play <span className="text-emerald-600 font-semibold">they own, wager, and win</span>.
            </p>
            
            <p className="text-lg text-clean-secondary leading-relaxed">
              Together, we are making the <span className="text-blue-600 font-semibold">Cronos ecosystem accessible, engaging, and rewarding for everyone</span>, transforming how people interact with cryptocurrency through fun, simple games designed for a global community.
            </p>
          </div>
        </div>
      </div>

      {/* Key Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {keyFeatures.map((feature, index) => (
          <div key={index} className="card-clean p-4 text-center">
            <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
              feature.color === 'purple' ? 'bg-violet-100 text-violet-600' :
              feature.color === 'blue' ? 'bg-blue-100 text-blue-600' :
              'bg-emerald-100 text-emerald-600'
            }`}>
              {feature.icon}
            </div>
            <h3 className="font-bold text-clean-primary text-base mb-2">{feature.title}</h3>
            <p className="text-sm text-clean-secondary">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Beta Testbed Section */}
      <div className="card-clean p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Badge className="bg-emerald-100 text-emerald-600 border-emerald-200">
                <Trophy className="w-3 h-3 mr-1" />
                Beta Live
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-clean-primary">Our First Game</h3>
            <p className="text-clean-secondary leading-relaxed">
              Our first game, a <span className="text-violet-600 font-semibold">Web3 tic-tac-toe with wagering on Cronos</span>, is more than just a launch — it's our <span className="text-emerald-600 font-semibold">beta testbed for the future</span>. From there, we aim to scale into a full GameFi ecosystem on Cronos Smart Chain that taps into the billions of unused funds in the crypto space.
            </p>
            <Button className="btn-pastel-purple" onClick={() => onTabChange?.('tictactoe')}>
              <Gamepad2 className="w-4 h-4 mr-2" />
              Try Beta Game
            </Button>
          </div>
          <div className="hidden md:block">
            <div className="card-clean p-6 bg-gradient-to-br from-violet-50 to-emerald-50">
              <div className="text-center space-y-3">
                <Rocket className="w-16 h-16 mx-auto text-violet-600" />
                <h4 className="font-bold text-clean-primary">Beta Testing</h4>
                <p className="text-clean-secondary text-sm">
                  Live testing environment for our GameFi ecosystem
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Security & Transparency */}
      <div className="card-clean p-6 md:p-8">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-clean-primary">Powered by Cronos Smart Chain</h3>
          <p className="text-clean-secondary max-w-2xl mx-auto">
            The Omcolorful network is built on the <span className="text-blue-600 font-semibold">Cronos ecosystem</span> with <span className="text-emerald-600 font-semibold">security-first principles</span> and complete transparency at every level.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {ecosystemFeatures.map((feature, index) => (
              <div key={index} className="card-clean p-4 text-center bg-gradient-to-br from-emerald-50 to-green-50">
                <div className="mx-auto w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3">
                  {feature.icon}
                </div>
                <h4 className="font-bold text-clean-primary text-sm mb-2">{feature.title}</h4>
                <p className="text-xs text-clean-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Roadmap Section */}
      <div className="card-clean p-6 md:p-8">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-clean-primary">Development Roadmap</h3>
          <p className="text-clean-secondary max-w-2xl mx-auto">
            Our journey from beta testing to a comprehensive GameFi ecosystem
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {roadmapItems.map((item, index) => (
              <div key={index} className="card-clean p-4 text-center">
                <div className="space-y-3">
                  <Badge className={`w-fit mx-auto ${
                    item.color === 'emerald' ? 'bg-emerald-100 text-emerald-600 border-emerald-200' :
                    item.color === 'purple' ? 'bg-violet-100 text-violet-600 border-violet-200' :
                    'bg-cyan-100 text-cyan-600 border-cyan-200'
                  }`}>
                    {item.status}
                  </Badge>
                  <h4 className="font-bold text-clean-primary text-sm">{item.phase}</h4>
                  <h5 className="font-semibold text-clean-primary">{item.title}</h5>
                  <p className="text-xs text-clean-secondary">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card-clean p-6 md:p-8 text-center bg-gradient-to-br from-violet-50 to-purple-50">
        <div className="space-y-4 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-violet-600">Join the Revolution</h3>
          <p className="text-clean-secondary">
            Be part of the next generation of Web3 gaming. Experience where simple games meet blockchain power.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button className="btn-pastel-purple" onClick={() => onTabChange?.('tictactoe')}>
              <Play className="w-4 h-4 mr-2" />
              Start Playing
            </Button>
            <Button className="btn-pastel-blue">
              <Users className="w-4 h-4 mr-2" />
              Join Community
            </Button>
          </div>
          
          <div className="flex justify-center gap-6 pt-4 text-xs text-clean-secondary">
            <span className="flex items-center">
              <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
              Secure
            </span>
            <span className="flex items-center">
              <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
              Transparent
            </span>
            <span className="flex items-center">
              <CheckCircle className="w-3 h-3 text-emerald-500 mr-1" />
              Rewarding
            </span>
          </div>
        </div>
      </div>

      {/* Team Member Modal */}
      <TeamMemberModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        member={selectedTeamMember}
      />
    </div>
  );
}