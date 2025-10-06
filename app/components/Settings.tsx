import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { 
  Settings as SettingsIcon, 
  Coins, 
  Link,
  Info,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Wifi,
  MessageCircle,
  Palette,
  Sun,
  Moon,
  Monitor,
  Radio
} from 'lucide-react';

interface SettingsProps {
  currency: string;
  smartChain: string;
  chatEnabled: boolean;
  newsTickerEnabled: boolean;
  themeMode: 'light' | 'dark';
  accentColor: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
  onCurrencyChange: (currency: string) => void;
  onSmartChainChange: (chain: string) => void;
  onChatToggle: (enabled: boolean) => void;
  onNewsTickerToggle: (enabled: boolean) => void;
  onThemeModeChange: (mode: 'light' | 'dark') => void;
  onAccentColorChange: (color: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink') => void;
}

export function Settings({ 
  currency, 
  smartChain, 
  chatEnabled,
  newsTickerEnabled,
  themeMode,
  accentColor,
  onCurrencyChange, 
  onSmartChainChange,
  onChatToggle,
  onNewsTickerToggle,
  onThemeModeChange,
  onAccentColorChange
}: SettingsProps) {
  const [expandedNetwork, setExpandedNetwork] = useState<string | null>(null);
  const [copiedRPC, setCopiedRPC] = useState<string | null>(null);
  
  const currencies = [
    { id: 'USD', name: 'US Dollar', symbol: '$', country: 'United States' },
    { id: 'PHP', name: 'Philippine Peso', symbol: '₱', country: 'Philippines' },
    { id: 'CAD', name: 'Canadian Dollar', symbol: 'C$', country: 'Canada' },
    { id: 'EUR', name: 'Euro', symbol: '€', country: 'European Union' }
  ];

  const accentColors = [
    { id: 'purple', name: 'Purple', hex: '#8B5CF6', preview: 'bg-purple-500' },
    { id: 'blue', name: 'Blue', hex: '#3B82F6', preview: 'bg-blue-500' },
    { id: 'cyan', name: 'Cyan', hex: '#06B6D4', preview: 'bg-cyan-500' },
    { id: 'emerald', name: 'Emerald', hex: '#10B981', preview: 'bg-emerald-500' },
    { id: 'yellow', name: 'Yellow', hex: '#F59E0B', preview: 'bg-yellow-500' },
    { id: 'orange', name: 'Orange', hex: '#F97316', preview: 'bg-orange-500' },
    { id: 'red', name: 'Red', hex: '#EF4444', preview: 'bg-red-500' },
    { id: 'pink', name: 'Pink', hex: '#EC4899', preview: 'bg-pink-500' }
  ];

  const smartChains = [
    { 
      id: 'cronos', 
      name: 'Cronos', 
      description: 'Fast, low-cost transactions',
      chainId: '25',
      symbol: 'CRO',
      blockExplorer: 'https://cronoscan.com',
      rpcUrls: [
        'https://evm.cronos.org',
        'https://cronos-rpc.publicnode.com',
        'https://cronos.blockpi.network/v1/rpc/public'
      ]
    },
    { 
      id: 'solana', 
      name: 'Solana', 
      description: 'High-speed blockchain',
      chainId: 'mainnet-beta',
      symbol: 'SOL',
      blockExplorer: 'https://explorer.solana.com',
      rpcUrls: [
        'https://api.mainnet-beta.solana.com',
        'https://solana-mainnet.g.alchemy.com/v2/demo',
        'https://rpc.ankr.com/solana'
      ]
    },
    { 
      id: 'ethereum', 
      name: 'Ethereum', 
      description: 'Largest smart contract platform',
      chainId: '1',
      symbol: 'ETH',
      blockExplorer: 'https://etherscan.io',
      rpcUrls: [
        'https://ethereum.publicnode.com',
        'https://eth.llamarpc.com',
        'https://rpc.ankr.com/eth'
      ]
    },
    { 
      id: 'polygon', 
      name: 'Polygon', 
      description: 'Ethereum scaling solution',
      chainId: '137',
      symbol: 'MATIC',
      blockExplorer: 'https://polygonscan.com',
      rpcUrls: [
        'https://polygon-rpc.com',
        'https://polygon-mainnet.g.alchemy.com/v2/demo',
        'https://rpc.ankr.com/polygon'
      ]
    }
  ];

  const copyToClipboard = async (text: string, rpcUrl: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRPC(rpcUrl);
      setTimeout(() => setCopiedRPC(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const toggleNetworkExpanded = (networkId: string) => {
    setExpandedNetwork(expandedNetwork === networkId ? null : networkId);
  };

  const handleNetworkSwitch = (chainId: string) => {
    const chain = smartChains.find(c => c.id === chainId);
    if (chain) {
      onSmartChainChange(chainId);
      console.log(`Switching to ${chain.name} network...`);
    }
  };

  return (
    <div className="space-y-6">
      <div className={`glass-card glass-card-${accentColor} rounded-xl p-6`}>
        <div className="flex items-center mb-4">
          <SettingsIcon className={`w-6 h-6 text-${accentColor}-600 mr-3`} />
          <h1 className={`text-3xl font-bold text-rainbow-gradient`}>Settings</h1>
        </div>
        <p className="text-theme-secondary">
          Configure your preferred currency, theme, and blockchain network for the Omcolorful Pulse platform.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Theme Settings */}
        <Card className="glass-card glass-card-purple">
          <CardHeader>
            <CardTitle className="text-purple-600 flex items-center">
              <Palette className="w-5 h-5 mr-2" />
              Theme & Colors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Dark/Light Mode Toggle */}
            <div>
              <label className="text-sm font-medium text-theme-primary mb-2 block">
                Display Mode
              </label>
              <div className="flex space-x-2">
                <Button
                  variant={themeMode === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onThemeModeChange('light')}
                  className={`flex-1 ${themeMode === 'light' ? 'btn-purple btn-glass' : ''}`}
                >
                  <Sun className="w-4 h-4 mr-1" />
                  Light
                </Button>
                <Button
                  variant={themeMode === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onThemeModeChange('dark')}
                  className={`flex-1 ${themeMode === 'dark' ? 'btn-purple btn-glass' : ''}`}
                >
                  <Moon className="w-4 h-4 mr-1" />
                  Dark
                </Button>
              </div>
            </div>

            {/* Accent Color Selection */}
            <div>
              <label className="text-sm font-medium text-theme-primary mb-2 block">
                Accent Color
              </label>
              <div className="grid grid-cols-4 gap-2">
                {accentColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => onAccentColorChange(color.id as any)}
                    className={`w-10 h-10 rounded-lg ${color.preview} hover:scale-110 transition-transform ${
                      accentColor === color.id ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent' : ''
                    }`}
                    title={color.name}
                  />
                ))}
              </div>
              <p className="text-xs text-theme-muted mt-2">
                Current: {accentColors.find(c => c.id === accentColor)?.name}
              </p>
            </div>
            
            <div className={`p-3 glass-card glass-card-${accentColor} rounded-lg`}>
              <div className="flex items-center space-x-2 mb-1">
                <Info className={`w-4 h-4 text-${accentColor}-600`} />
                <span className={`text-sm font-medium text-${accentColor}-600`}>Theme Status</span>
              </div>
              <p className="text-sm text-theme-primary">
                {themeMode === 'light' ? 'Light mode active' : 'Dark mode active'}
              </p>
              <p className="text-xs text-theme-muted mt-1">
                Accent: {accentColors.find(c => c.id === accentColor)?.name} theme
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Currency Settings */}
        <Card className="glass-card glass-card-emerald">
          <CardHeader>
            <CardTitle className="text-emerald-600 flex items-center">
              <Coins className="w-5 h-5 mr-2" />
              Display Currency
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-theme-primary mb-2 block">
                Select Country Currency
              </label>
              <Select value={currency} onValueChange={onCurrencyChange}>
                <SelectTrigger className="w-full glass-card">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((curr) => (
                    <SelectItem key={curr.id} value={curr.id}>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm">{curr.symbol}</span>
                        <span>{curr.name}</span>
                        <span className="text-xs text-theme-muted">({curr.country})</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="glass-card glass-card-emerald rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Info className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-600">Current Selection</span>
              </div>
              <p className="text-sm text-theme-primary">
                {currencies.find(c => c.id === currency)?.name || 'US Dollar'} ({currencies.find(c => c.id === currency)?.symbol || '$'})
              </p>
              <p className="text-xs text-theme-muted mt-1">
                From: {currencies.find(c => c.id === currency)?.country || 'United States'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Current Network Status */}
        <Card className="glass-card glass-card-blue">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center">
              <Wifi className="w-5 h-5 mr-2" />
              Current Network
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="glass-card glass-card-blue rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Wifi className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Connected Network</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-theme-primary font-medium">
                  {smartChains.find(c => c.id === smartChain)?.name || 'Cronos'}
                </p>
                <p className="text-xs text-theme-muted">
                  Chain ID: {smartChains.find(c => c.id === smartChain)?.chainId || '25'}
                </p>
                <p className="text-xs text-theme-muted">
                  Symbol: {smartChains.find(c => c.id === smartChain)?.symbol || 'CRO'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat & News Settings */}
        <Card className="glass-card glass-card-pink">
          <CardHeader>
            <CardTitle className="text-pink-600 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Interface Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium text-theme-primary">
                  Enable Chat
                </label>
                <p className="text-xs text-theme-muted">
                  Show chat bubble and messaging features
                </p>
              </div>
              <Switch
                checked={chatEnabled}
                onCheckedChange={onChatToggle}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <label className="text-sm font-medium text-theme-primary">
                  News Ticker
                </label>
                <p className="text-xs text-theme-muted">
                  Show live CRO market data ribbon
                </p>
              </div>
              <Switch
                checked={newsTickerEnabled}
                onCheckedChange={onNewsTickerToggle}
              />
            </div>
            
            <div className="glass-card glass-card-pink rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Info className="w-4 h-4 text-pink-600" />
                <span className="text-sm font-medium text-pink-600">Feature Status</span>
              </div>
              <p className="text-sm text-theme-primary">
                Chat: {chatEnabled ? 'enabled' : 'disabled'} • News: {newsTickerEnabled ? 'enabled' : 'disabled'}
              </p>
              <p className="text-xs text-theme-muted mt-1">
                {newsTickerEnabled 
                  ? 'Live CRO market data is scrolling in the ribbon'
                  : 'Toggle news ticker to see live market updates'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network RPC Settings */}
      <Card className={`glass-card glass-card-${accentColor}`}>
        <CardHeader>
          <CardTitle className={`text-${accentColor}-600 flex items-center`}>
            <Link className="w-5 h-5 mr-2" />
            Blockchain Networks & RPC Connections
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <label className="text-sm font-medium text-theme-primary block">
              Available Networks (Click to view RPC details and switch)
            </label>
            {smartChains.map((chain) => (
              <div 
                key={chain.id}
                className={`glass-card border rounded-lg transition-all ${
                  smartChain === chain.id 
                    ? `glass-card-${accentColor} border-${accentColor}-300` 
                    : 'glass-card border-theme hover:border-accent-theme'
                }`}
              >
                <div 
                  className="p-4 cursor-pointer"
                  onClick={() => toggleNetworkExpanded(chain.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="font-medium text-theme-primary flex items-center space-x-2">
                          <span>{chain.name}</span>
                          {smartChain === chain.id && (
                            <Badge className={`bg-${accentColor}-100 text-${accentColor}-700 border-${accentColor}-300`}>
                              Current
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-theme-secondary">{chain.description}</div>
                        <div className="text-xs text-theme-muted mt-1">
                          Chain ID: {chain.chainId} • Symbol: {chain.symbol}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {expandedNetwork === chain.id ? (
                        <ChevronUp className="w-4 h-4 text-theme-muted" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-theme-muted" />
                      )}
                    </div>
                  </div>
                </div>

                {expandedNetwork === chain.id && (
                  <div className="px-4 pb-4 border-t border-theme">
                    <div className="mt-3 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-theme-primary">RPC Endpoints</h4>
                        {smartChain !== chain.id && (
                          <Button 
                            size="sm" 
                            onClick={() => handleNetworkSwitch(chain.id)}
                            className={`btn-${accentColor} btn-glass`}
                          >
                            Switch Network
                          </Button>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        {chain.rpcUrls.map((rpc, index) => (
                          <div 
                            key={index}
                            className="flex items-center justify-between glass-card p-3 rounded border-theme"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-mono text-theme-primary truncate">
                                {rpc}
                              </div>
                              <div className="text-xs text-theme-muted mt-1">
                                RPC {index + 1} • {index === 0 ? 'Primary' : 'Backup'} • Click copy to clipboard
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => copyToClipboard(rpc, rpc)}
                              className="ml-2 h-8 w-8 p-0 glass-card"
                            >
                              {copiedRPC === rpc ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 glass-card p-3 rounded border-theme">
                        <div className="text-xs text-theme-secondary space-y-1">
                          <div><strong>Block Explorer:</strong> 
                            <a 
                              href={chain.blockExplorer} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className={`text-${accentColor}-600 hover:text-${accentColor}-800 ml-1`}
                            >
                              {chain.blockExplorer}
                            </a>
                          </div>
                          <div><strong>Native Currency:</strong> {chain.symbol}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Information */}
      <Card className="glass-card glass-card-cyan">
        <CardHeader>
          <CardTitle className="text-cyan-600 flex items-center">
            <Info className="w-5 h-5 mr-2" />
            Network Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card glass-card-blue p-4 rounded-lg space-y-2">
              <div className="font-medium text-blue-600">Cronos Network</div>
              <div className="text-sm text-theme-secondary space-y-1">
                <div>• Low transaction fees (~$0.01)</div>
                <div>• Fast confirmation times (5-6 seconds)</div>
                <div>• EVM compatible</div>
                <div>• DeFi ecosystem integration</div>
              </div>
            </div>
            <div className="glass-card glass-card-purple p-4 rounded-lg space-y-2">
              <div className="font-medium text-purple-600">Solana Network</div>
              <div className="text-sm text-theme-secondary space-y-1">
                <div>• Ultra-low fees (~$0.00025)</div>
                <div>• High throughput (65k TPS)</div>
                <div>• Sub-second finality</div>
                <div>• Growing GameFi ecosystem</div>
              </div>
            </div>
            <div className="glass-card glass-card-emerald p-4 rounded-lg space-y-2">
              <div className="font-medium text-emerald-600">Ethereum Network</div>
              <div className="text-sm text-theme-secondary space-y-1">
                <div>• Established ecosystem</div>
                <div>• Maximum security</div>
                <div>• Largest DeFi platform</div>
                <div>• Higher gas fees</div>
              </div>
            </div>
            <div className="glass-card glass-card-orange p-4 rounded-lg space-y-2">
              <div className="font-medium text-orange-600">Polygon Network</div>
              <div className="text-sm text-theme-secondary space-y-1">
                <div>• Ethereum Layer 2</div>
                <div>• Low fees (~$0.001)</div>
                <div>• Fast transactions</div>
                <div>• EVM compatibility</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}