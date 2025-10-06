import { useState, useEffect, useMemo } from 'react';
import { Activity } from 'lucide-react';

interface CroNewsTickerProps {
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
}

export function CroNewsTicker({ accentColor = 'purple' }: CroNewsTickerProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Mock CRO data - in a real app, this would come from an API
  const croData = {
    price: 0.0987,
    priceChange: 2.34,
    marketCap: '2.58B',
    volume24h: '45.7M',
    isPositive: true
  };

  // News items that will scroll - including all CRO market data
  const newsItems = [
    `🔥 CRO LIVE: ${croData.price.toFixed(4)} ${croData.isPositive ? '🔺' : '🔻'} ${Math.abs(croData.priceChange)}% (24h)`,
    `💎 Market Cap: ${croData.marketCap} USD`,
    `📈 24h Volume: ${croData.volume24h} USD`,
    `⚡ Total Value Locked: $1.2B across Cronos DeFi protocols`,
    `🚀 Cronos Chain processes 2.1M transactions daily`,
    `🎮 Gaming dApps surge 40% on Cronos network`,
    `🏆 New DeFi protocol launches with $25M TVL`,
    `💰 CRO staking rewards increased to 12.5% APY`,
    `🌐 Cronos ecosystem expands to 200+ active dApps`,
    `🤝 Major partnership with leading Web3 gaming platform`,
    `🔥 CRO burns 50M tokens in quarterly deflationary update`,
    `🌉 Cronos Bridge facilitates $100M+ cross-chain volume`,
    `📊 Daily active addresses reach new ATH of 85K`,
    `🛡️ Security audit completed for 15 new Cronos protocols`,
    `🎯 NFT marketplace volume increases 75% month-over-month`,
    `⚡ Network upgrade reduces transaction fees by 30%`,
    `🎪 Cronos Carnival event distributes $500K in rewards`
  ];

  // Update time every 5 seconds to reduce performance impact
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Memoize ticker content to prevent unnecessary recalculations
  const tickerContent = useMemo(() => {
    return [...newsItems, ...newsItems].join(' • ');
  }, []);

  return (
    <div className="relative overflow-hidden h-full">
      <div className="py-3 h-full">
        <div className="flex items-center space-x-4 h-full">
          {/* Live indicator */}
          <div className="flex items-center space-x-2 flex-shrink-0 z-10">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-theme-primary">LIVE</span>
            </div>
            <Activity className="w-4 h-4 text-theme-secondary" />
          </div>

          {/* Scrolling news ticker with all CRO data */}
          <div className="flex-1 relative">
            <div className="ticker-container">
              <div className="ticker-content">
                <span className="text-sm text-theme-secondary whitespace-nowrap pr-8">
                  {tickerContent}
                </span>
              </div>
            </div>
          </div>

          {/* Timestamp */}
          <div className="flex-shrink-0 z-10">
            <span className="text-xs text-theme-muted">
              {currentTime.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}