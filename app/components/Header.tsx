'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Wallet, User, LogOut, Edit3 } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

const omcolorfulLogo = "../../assets/84a24289559735068ca68f34c3def0beeb5b1abf.png";
const cronosHeroImage = "../../assets/860e6998d05ec8fd619113f875b524792505766d.png";
const colorfulLogo = "../../assets/d6450e794570a5f953f2dca9524076030534defc.png";
const cronosChain = "../../assets/7f67fde5cefc99c7275ba648b9f2dec7399979cc.png";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { UsernameChangeModal } from './UsernameChangeModal';

import { useAccount, useDisconnect } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';

interface HeaderProps {
  onMenuToggle: () => void;
  currency?: string;
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
  onWalletConnectionChange?: (connected: boolean) => void;
  smartChain?: string;
  onNavigateToSettings?: () => void;
}

export function Header({
  onMenuToggle,
  currency = 'USD',
  accentColor = 'purple',
  onWalletConnectionChange,
  smartChain = 'cronos',
  onNavigateToSettings,
}: HeaderProps) {

  // ✅ Real wallet state from wagmi (no local mocks)
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();

  // ✅ Mount guard to avoid hydration mismatch for wallet UI
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Username UX (unchanged)
  const [username, setUsername] = useState('Player');
  const [hasUsedFreeChange, setHasUsedFreeChange] = useState(false);
  const [showUsernameModal, setShowUsernameModal] = useState(false);

  // Notify parent on connect/disconnect (preserved)
  useEffect(() => {
    onWalletConnectionChange?.(isConnected);
  }, [isConnected, onWalletConnectionChange]);

  const handleUsernameChange = (newUsername: string, isFirstChange: boolean) => {
    setUsername(newUsername);
    if (isFirstChange) setHasUsedFreeChange(true);
  };

  if (!mounted) return null;

  const shortAddr = address ? `${address.slice(0, 2)}...${address.slice(-4)}` : '';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-3 py-2 sm:px-6 sm:py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={onMenuToggle}
            className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center pulse-rainbow logo-futuristic-hover transition-all duration-200 cursor-pointer overflow-hidden glass-card-${accentColor} active:scale-95`}
            aria-label="Toggle menu"
          >
            <img
              src={omcolorfulLogo}
              alt="Omcolorful Pulse Logo"
              className="w-8 h-8 sm:w-12 sm:h-12 object-cover"
            />
          </button>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-rainbow-gradient">Omcolorful Pulse</h1>
            <p className="text-sm text-theme-secondary">The future of gaming</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          {!isConnected ? (
            <Button
              onClick={() => openConnectModal?.()}  // ⬅️ opens RainbowKit modal
              className={`btn-${accentColor} btn-glass text-white shadow-lg hover:shadow-xl transition-all duration-300 text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2`}
            >
              <Wallet className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Connect Wallet</span>
              <span className="sm:hidden">Connect</span>
            </Button>
          ) : (
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Wallet Address Display (kept style) */}
              <div className={`glass-card glass-card-${accentColor} px-2 py-1 sm:px-3 sm:py-2 rounded-lg transition-all duration-200`}>
                <span className="text-xs sm:text-sm font-medium text-rainbow-gradient">
                  {shortAddr || '0x0000'}
                </span>
              </div>

              {/* Wallet Dropdown (Disconnect wired) */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`glass-card glass-card-${accentColor} h-8 w-8 sm:h-10 sm:w-10 p-0 text-theme-secondary`}
                  >
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="glass-card border-theme shadow-xl text-theme-primary" align="end">
                  <DropdownMenuLabel className="text-theme-muted">My Account</DropdownMenuLabel>
                  <div className="px-2 py-1">
                    <p className="text-xs text-theme-muted">Wallet Address:</p>
                    <p className="text-sm font-mono text-theme-primary break-all">{address}</p>
                  </div>
                  <DropdownMenuSeparator className="border-theme" />
                  <DropdownMenuItem
                    onClick={onNavigateToSettings}
                    className={`hover:bg-${accentColor}-500/15 text-theme-primary cursor-pointer`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={cronosChain}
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
                  <DropdownMenuItem
                    onClick={() => setShowUsernameModal(true)}
                    className={`hover:bg-${accentColor}-500/15 text-theme-primary`}
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Change Username
                  </DropdownMenuItem>
                  <DropdownMenuItem className={`hover:bg-${accentColor}-500/15 text-theme-primary`}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => disconnect()}   // ⬅️ wagmi disconnect
                    className="text-red-400 hover:bg-red-500/10"
                  >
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