import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Wallet, User, LogOut, Edit3 } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';


const omcolorfulLogo = "../../assets/84a24289559735068ca68f34c3def0beeb5b1abf.png";
const cronosHeroImage = "../../assets/860e6998d05ec8fd619113f875b524792505766d.png";
const colorfulLogo = "../../assets/d6450e794570a5f953f2dca9524076030534defc.png";



import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { UsernameChangeModal } from './UsernameChangeModal';

interface HeaderProps {
  onMenuToggle: () => void;
  currency?: string;
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
  onWalletConnectionChange?: (connected: boolean) => void;
  smartChain?: string;
  onNavigateToSettings?: () => void;
}

export function Header({ onMenuToggle, currency = 'USD', accentColor = 'purple', onWalletConnectionChange, smartChain = 'cronos', onNavigateToSettings }: HeaderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [username, setUsername] = useState('Player');
  const [hasUsedFreeChange, setHasUsedFreeChange] = useState(false);
  const [isLongPressing, setIsLongPressing] = useState(false);
  const [longPressProgress, setLongPressProgress] = useState(0);
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const longPressStartTimeRef = useRef<number>(0);

  const connectWallet = async () => {
    // Mock wallet connection - in real implementation, this would connect to MetaMask, WalletConnect, etc.
    const mockAddress = '0x1234...5678';
    setWalletAddress(mockAddress);
    setIsConnected(true);
    onWalletConnectionChange?.(true);
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress('');
    setUsername('Player');
    setHasUsedFreeChange(false);
    onWalletConnectionChange?.(false);
  };

  const startLongPress = () => {
    if (!isConnected) return;
    
    longPressStartTimeRef.current = Date.now();
    setIsLongPressing(true);
    setLongPressProgress(0);

    // Start progress animation
    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - longPressStartTimeRef.current;
      const progress = Math.min((elapsed / 3000) * 100, 100);
      setLongPressProgress(progress);
    }, 50);

    // Set timer for completion
    longPressTimerRef.current = setTimeout(() => {
      completeLongPress();
    }, 3000);
  };

  const stopLongPress = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    setIsLongPressing(false);
    setLongPressProgress(0);
  };

  const completeLongPress = () => {
    stopLongPress();
    setShowUsernameModal(true);
  };

  const handleUsernameChange = (newUsername: string, isFirstChange: boolean) => {
    setUsername(newUsername);
    if (isFirstChange) {
      setHasUsedFreeChange(true);
    }
    // In a real app, you would also handle payment processing here for non-free changes
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onMenuToggle}
            className={`w-12 h-12 rounded-xl flex items-center justify-center pulse-rainbow logo-futuristic-hover transition-all duration-200 cursor-pointer overflow-hidden glass-card-${accentColor} active:scale-95`}
            aria-label="Toggle menu"
          >
            <img 
              src={omcolorfulLogo} 
              alt="Omcolorful Pulse Logo" 
              className="w-12 h-12 object-cover"
            />
          </button>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-rainbow-gradient">
              Omcolorful Pulse
            </h1>
            <p className="text-sm text-theme-secondary">The future of gaming</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {!isConnected ? (
            <Button
              onClick={connectWallet}
              className={`btn-${accentColor} btn-glass text-white shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <Wallet className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>
          ) : (
            <div className="flex items-center space-x-3">
              {/* Username Display with Long Press */}
              <div className="relative group">
                <div
                  className="relative cursor-pointer"
                  onMouseDown={startLongPress}
                  onMouseUp={stopLongPress}
                  onMouseLeave={stopLongPress}
                  onTouchStart={startLongPress}
                  onTouchEnd={stopLongPress}
                >
                  <div className={`glass-card glass-card-${accentColor} px-3 py-2 rounded-lg transition-all duration-200`}>
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className={`bg-gradient-to-br from-${accentColor}-500 to-${accentColor}-600 text-white text-xs`}>
                          {username.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-theme-primary">{username}</span>
                        <span className="text-xs text-theme-muted">{walletAddress}</span>
                      </div>
                      <Edit3 className="w-3 h-3 text-theme-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  
                  {/* Long Press Progress Bar */}
                  {isLongPressing && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gray-700 rounded-b-lg overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r from-${accentColor}-400 to-${accentColor}-600 transition-all duration-75 ease-out`}
                        style={{ width: `${longPressProgress}%` }}
                      />
                    </div>
                  )}
                </div>
                
                {/* Long Press Hint Tooltip */}
                {!isLongPressing && (
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 pointer-events-none">
                    <div className="glass-card text-theme-muted text-xs px-2 py-1 rounded whitespace-nowrap">
                      Hold to change name
                    </div>
                  </div>
                )}
                
                {/* Long Press Progress Text */}
                {isLongPressing && (
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none">
                    <div className={`glass-card bg-${accentColor}-600/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap`}>
                      Hold to change name... {Math.round(longPressProgress)}%
                    </div>
                  </div>
                )}
              </div>

              {/* Wallet Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className={`glass-card glass-card-${accentColor} h-10 w-10 p-0 text-theme-secondary`}>
                    <User className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="glass-card border-theme shadow-xl text-theme-primary" align="end">
                  <DropdownMenuLabel className="text-theme-muted">My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="border-theme" />
                  <DropdownMenuItem onClick={onNavigateToSettings} className={`hover:bg-${accentColor}-500/15 text-theme-primary cursor-pointer`}>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded overflow-hidden flex-shrink-0">
                        <img 
                          src={cronosLogo} 
                          alt="Cronos Network" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm">{smartChain.charAt(0).toUpperCase() + smartChain.slice(1)} Network</span>
                        <span className="text-xs text-theme-muted">Click to change network</span>
                      </div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="border-theme" />
                  <DropdownMenuItem onClick={() => setShowUsernameModal(true)} className={`hover:bg-${accentColor}-500/15 text-theme-primary`}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Change Username
                  </DropdownMenuItem>
                  <DropdownMenuItem className={`hover:bg-${accentColor}-500/15 text-theme-primary`}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={disconnectWallet} className="text-red-400 hover:bg-red-500/10">
                    <LogOut className="w-4 h-4 mr-2" />
                    Disconnect
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>

      {/* Username Change Modal */}
      <UsernameChangeModal
        isOpen={showUsernameModal}
        onClose={() => setShowUsernameModal(false)}
        currentUsername={username}
        hasUsedFreeChange={hasUsedFreeChange}
        currency={currency}
        onUsernameChange={handleUsernameChange}
      />
    </header>
  );
}