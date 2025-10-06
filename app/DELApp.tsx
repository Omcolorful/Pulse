import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TicTacToe } from './components/TicTacToe';
import { AboutPanel } from './components/AboutPanel';
import { WhitePaper } from './components/WhitePaper';
import { Settings } from './components/Settings';
import { Chat } from './components/Chat';
import { GameLoadingScreen } from './components/GameLoadingScreen';
import { StickyNewsTicker } from './components/StickyNewsTicker';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [smartChain, setSmartChain] = useState('cronos');
  const [chatEnabled, setChatEnabled] = useState(false);
  const [newsTickerEnabled, setNewsTickerEnabled] = useState(false);
  const [isGameFullscreen, setIsGameFullscreen] = useState(false);
  const [showGameLoading, setShowGameLoading] = useState(false);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');
  const [accentColor, setAccentColor] = useState<'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink'>('purple');
  const [globalWalletConnected, setGlobalWalletConnected] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [gameLoadingParams, setGameLoadingParams] = useState({
    gameMode: 'practice' as 'practice' | 'multiplayer',
    selectedTier: '',
  });
  const [gameState, setGameState] = useState({
    gameMode: 'multiplayer' as 'practice' | 'multiplayer',
    selectedTier: '',
    gameStarted: false,
    walletConnected: false,
  });

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const handleGameStart = (gameMode: 'practice' | 'multiplayer', selectedTier?: string, walletConnected?: boolean) => {
    setGameLoadingParams({ gameMode, selectedTier: selectedTier || '' });
    setGameState({
      gameMode,
      selectedTier: selectedTier || '',
      gameStarted: true,
      walletConnected: walletConnected || false,
    });
    
    // Skip loading screen for practice mode - go directly to fullscreen
    if (gameMode === 'practice') {
      setIsGameFullscreen(true);
    } else {
      // Show loading screen only for multiplayer games
      setShowGameLoading(true);
    }
  };

  const handleGameStateChange = (newState: Partial<typeof gameState>) => {
    setGameState(prev => ({ ...prev, ...newState }));
  };

  const handleLoadingComplete = () => {
    setShowGameLoading(false);
    setIsGameFullscreen(true);
  };

  const handleGameExit = () => {
    console.log('handleGameExit called');
    setIsGameFullscreen(false);
    setShowGameLoading(false);
    setGameState({
      gameMode: 'multiplayer',
      selectedTier: '',
      gameStarted: false,
      walletConnected: gameState.walletConnected, // Preserve wallet connection
    });
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleBuildWithUsClick = () => {
    console.log('Build with us clicked!'); // Debug log
    setShowContactModal(true);
    // Close sidebar on mobile when modal opens
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutPanel onTabChange={setActiveTab} />;
      case 'tictactoe':
        return (
          <TicTacToe 
            currency={currency} 
            smartChain={smartChain}
            onGameStart={handleGameStart}
            isFullscreen={isGameFullscreen}
            onGameExit={handleGameExit}
            gameState={gameState}
            onGameStateChange={handleGameStateChange}
            globalWalletConnected={globalWalletConnected}
          />
        );
      case 'whitepaper':
        return <WhitePaper />;
      case 'settings':
        return (
          <Settings 
            currency={currency}
            smartChain={smartChain}
            chatEnabled={chatEnabled}
            newsTickerEnabled={newsTickerEnabled}
            themeMode={themeMode}
            accentColor={accentColor}
            onCurrencyChange={setCurrency}
            onSmartChainChange={setSmartChain}
            onChatToggle={setChatEnabled}
            onNewsTickerToggle={setNewsTickerEnabled}
            onThemeModeChange={setThemeMode}
            onAccentColorChange={setAccentColor}
          />
        );
      default:
        return <AboutPanel />;
    }
  };

  // Show loading screen
  if (showGameLoading) {
    return (
      <GameLoadingScreen
        onLoadingComplete={handleLoadingComplete}
        gameMode={gameLoadingParams.gameMode}
        selectedTier={gameLoadingParams.selectedTier}
        currency={currency}
        onExit={handleGameExit}
      />
    );
  }

  // Show fullscreen game - render TicTacToe directly without container
  if (isGameFullscreen) {
    return (
      <TicTacToe 
        currency={currency} 
        smartChain={smartChain}
        onGameStart={handleGameStart}
        isFullscreen={isGameFullscreen}
        onGameExit={handleGameExit}
        gameState={gameState}
        onGameStateChange={handleGameStateChange}
        globalWalletConnected={globalWalletConnected}
      />
    );
  }

  // Normal dashboard view
  return (
    <div className="min-h-screen bg-primary-theme relative overflow-hidden floating-orbs">
      {/* Optimized Background Elements */}
      <div className="absolute inset-0 bg-overlay-theme"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.08),transparent_60%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.06),transparent_60%)]"></div>
      
      {/* Main Dashboard Content */}
      <div className="relative z-10">
        <Header 
          onMenuToggle={handleMenuToggle} 
          currency={currency} 
          accentColor={accentColor}
          onWalletConnectionChange={setGlobalWalletConnected}
          smartChain={smartChain}
          onNavigateToSettings={() => setActiveTab('settings')}
        />
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={handleSidebarClose}
          accentColor={accentColor}
          onBuildWithUsClick={handleBuildWithUsClick}
        />
        
        {/* Sticky News Ticker */}
        {newsTickerEnabled && <StickyNewsTicker accentColor={accentColor} />}
        
        {/* Main Content - Dynamic margin based on sidebar state */}
        <main className={`${sidebarOpen ? 'md:ml-64' : 'ml-0'} ${newsTickerEnabled ? 'pt-36' : 'pt-20'} min-h-screen transition-all duration-300`}>
          <div className="container mx-auto px-3 py-4 sm:px-4 sm:py-6 lg:px-6 lg:py-8">
            {renderContent()}
          </div>
        </main>

        {/* Chat Component */}
        <Chat isVisible={chatEnabled} accentColor={accentColor} />

        {/* Contact Modal */}
        <ContactModal 
          isOpen={showContactModal} 
          onClose={() => setShowContactModal(false)}
          accentColor={accentColor}
        />
      </div>
    </div>
  );
}