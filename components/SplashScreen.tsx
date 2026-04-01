import React from 'react';
import { Gauge } from 'lucide-react';

const SplashScreen: React.FC<{ isExiting: boolean }> = ({ isExiting }) => {
  return (
    <div
      className={`fixed inset-0 z-[300] bg-slate-900 flex flex-col items-center justify-center transition-all duration-1000 cubic-bezier(0.19, 1, 0.22, 1) ${isExiting ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'
        }`}
    >
      {/* Dynamic Background */}
      <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[60%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-20%] left-[-20%] w-[80%] h-[60%] bg-blue-600/5 blur-[120px] rounded-full"></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Brand Mark */}
        <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-[#1AC0E6] to-[#0D9488] shadow-2xl shadow-cyan-500/20 flex items-center justify-center mb-10 rotate-12 animate-in zoom-in duration-700">
          <div className="bg-white/10 backdrop-blur-md w-full h-full rounded-[40px] flex items-center justify-center border border-white/20">
            <Gauge size={60} strokeWidth={1.5} className="text-white -rotate-12" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          <h1 className="text-5xl font-black text-white tracking-tight mb-2">BodyCheck</h1>
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-4 bg-white/20"></div>
            <p className="text-cyan-400 font-black text-[10px] uppercase tracking-[0.4em]">Pro Fitness Suite</p>
            <div className="h-[1px] w-4 bg-white/20"></div>
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      <div className="absolute bottom-24 flex flex-col items-center gap-4">
        <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-cyan-500 w-1/2 rounded-full animate-[loading_1.5s_infinite]"></div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
        }
      `}</style>

      {/* Home Indicator */}
      <div className="w-32 h-1.5 bg-white/10 rounded-full absolute bottom-4"></div>
    </div>
  );
};

export default SplashScreen;
