import React, { useEffect, useState } from 'react';
import { Home, Activity, User, LayoutGrid, Gauge } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { triggerHaptic } from '../utils/haptics';

const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState(location.pathname);

  // Sync active path with location on every route change
  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  const navItems = [
    { label: 'Home', icon: Home, path: '/', activePaths: ['/'] },
    { label: 'Trends', icon: Activity, path: '/trends', activePaths: ['/trends', '/analysis', '/share'] },
    { label: 'Tools', icon: LayoutGrid, path: '/tools', activePaths: ['/tools', '/bmi-calculator', '/ideal-weight', '/calories', '/body-composition'] },
    { label: 'Profile', icon: User, path: '/profile', activePaths: ['/profile', '/premium'] },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[150] animate-in slide-in-from-bottom-8 duration-1000">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-gray-100/50 dark:border-white/10 rounded-[32px] px-2 py-3 flex justify-around items-center shadow-2xl shadow-cyan-900/10">
        {navItems.map((item) => {
          const isActive = item.activePaths?.includes(activePath) || activePath === item.path;
          return (
            <button
              key={item.label}
              onClick={() => {
                triggerHaptic('light');
                navigate(item.path);
              }}
              className="relative flex flex-col items-center gap-1 group py-2 flex-1"
            >
              {isActive && (
                <div className="absolute inset-0 bg-cyan-500/10 rounded-2xl animate-in fade-in zoom-in duration-300 mx-2"></div>
              )}
              <div className={`relative transition-all duration-300 ${isActive ? 'scale-110 -translate-y-1' : 'group-hover:scale-110'}`}>
                <item.icon
                  size={24}
                  strokeWidth={isActive ? 3 : 2}
                  className={`transition-colors duration-300 ${isActive ? 'text-[#1AC0E6]' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400'}`}
                />
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                )}
              </div>
              <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-300 ${isActive ? 'text-[#1AC0E6] opacity-100' : 'text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;
