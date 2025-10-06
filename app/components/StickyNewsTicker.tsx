import { useState, useEffect } from 'react';
import { CroNewsTicker } from './CroNewsTicker';

interface StickyNewsTickerProps {
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
}

export function StickyNewsTicker({ accentColor = 'purple' }: StickyNewsTickerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlTicker = () => {
      const currentScrollY = window.scrollY;
      
      // Always show ticker when at very top
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Hide when scrolling down and past header
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY - 5) {
        // Show when scrolling up with slight threshold to avoid jitter
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          controlTicker();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className={`sticky-ticker ${isVisible ? 'visible' : 'hidden'}`}>
      {/* Full width background container with accent border */}
      <div 
        className="absolute inset-0 backdrop-blur-md bg-glass-white border-b-2"
        style={{
          borderBottomColor: `var(--color-brand-${accentColor})`,
          backgroundColor: 'var(--glass-white)',
        }}
      />
      
      {/* Content container with sidebar spacing */}
      <div className="relative px-6 md:ml-64 h-full">
        <CroNewsTicker accentColor={accentColor} />
      </div>
    </div>
  );
}