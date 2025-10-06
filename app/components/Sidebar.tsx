import { cn } from './ui/utils';
import { 
  Gamepad2, 
  Info, 
  Trophy,
  TrendingUp,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
  onBuildWithUsClick?: () => void;
}

export function Sidebar({ activeTab, onTabChange, isOpen, onClose, accentColor = 'purple', onBuildWithUsClick }: SidebarProps) {

  const menuItems = [
    { id: 'about', label: 'About', icon: Info },
    { id: 'tictactoe', label: 'Tic-Tac-Toe', icon: Gamepad2 },
    { id: 'whitepaper', label: 'White Paper', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 sm:top-20 h-screen sm:h-[calc(100vh-5rem)] w-64 z-40 transition-transform duration-300 ease-in-out flex flex-col",
        "glass-nav",
        "border-r border-theme shadow-xl",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <nav className="pt-20 sm:pt-6 px-6 pb-6 space-y-2 flex-shrink-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  // Only close sidebar on mobile
                  if (window.innerWidth < 768) {
                    onClose();
                  }
                }}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                  `hover:bg-${accentColor}-500/10 hover:shadow-md glass-card`,
                  isActive 
                    ? `glass-card-${accentColor} border border-${accentColor}-400/35 shadow-lg text-${accentColor}-glow` 
                    : "text-theme-secondary hover:text-theme-primary"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? `text-${accentColor}-glow` : "")} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Stats card */}
        <div className={`mx-6 mt-8 p-4 glass-card glass-card-${accentColor} rounded-lg flex-shrink-0`}>
          <h3 className={`font-semibold text-${accentColor}-glow mb-2`}>Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-theme-muted">Games Played</span>
              <span className={`font-medium text-${accentColor}-glow`}>12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-theme-muted">Total Earnings</span>
              <span className="font-medium text-emerald-glow">$1,234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-theme-muted">Rank</span>
              <span className="font-medium text-yellow-glow">#47</span>
            </div>
          </div>
        </div>

        {/* Spacer to push "Build with us." to bottom */}
        <div className="flex-grow"></div>

        {/* Build with us button */}
        {onBuildWithUsClick && (
          <div className="p-6 pt-0 flex-shrink-0">
            <button
              onClick={onBuildWithUsClick}
              className="text-theme-muted hover:text-theme-primary transition-colors duration-200 text-sm cursor-pointer"
            >
              Build with us.
            </button>
          </div>
        )}
      </aside>
    </>
  );
}