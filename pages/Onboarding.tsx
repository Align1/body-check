import React, { useState } from 'react';
import { Heart, Activity, ChevronRight, ArrowLeft, ShieldCheck, Zap, Target, Gauge, Sparkles } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const slides = [
    {
      tag: "Track Your Health",
      title: "Know Your Body Better",
      description: "Get instant BMI results, track your weight over time, and understand what the numbers actually mean for your health.",
      icon: <Activity size={80} className="text-[#1AC0E6]" />,
      glow: "bg-cyan-500/20",
      image: (
        <div className="w-full aspect-square rounded-[48px] bg-slate-900 border border-white/5 relative flex items-center justify-center overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1AC0E6]/10 to-transparent"></div>
          <div className="relative z-10 w-40 h-64 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col gap-4">
            <div className="h-8 w-full bg-[#1AC0E6]/20 rounded-xl animate-pulse"></div>
            <div className="h-2 w-3/4 bg-white/20 rounded-full"></div>
            <div className="h-2 w-1/2 bg-white/10 rounded-full"></div>
            <div className="mt-auto h-24 w-full bg-white/5 rounded-2xl flex items-center justify-center">
              <Gauge size={32} className="text-[#1AC0E6] opacity-40" />
            </div>
          </div>
        </div>
      )
    },
    {
      tag: "Understand Your BMI",
      title: "What Your BMI Means",
      description: "BMI tells you if your weight is healthy for your height. We break it down simply — underweight, healthy, overweight, or obese.",
      icon: <ShieldCheck size={80} className="text-emerald-400" />,
      glow: "bg-emerald-500/20",
      image: (
        <div className="w-full aspect-square flex items-end justify-center gap-4 py-8">
          <div className="w-20 h-40 bg-amber-500/10 rounded-[28px] border border-amber-500/20 flex flex-col items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 blur-sm"></div>
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">LOW</span>
          </div>
          <div className="w-24 h-56 bg-emerald-500/20 rounded-[32px] border border-emerald-500/30 flex flex-col items-center justify-center gap-4 scale-110 shadow-2xl shadow-emerald-500/10">
            <div className="w-12 h-12 rounded-full bg-emerald-500/40 flex items-center justify-center">
              <ShieldCheck size={24} className="text-emerald-400" />
            </div>
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">HEALTHY</span>
          </div>
          <div className="w-20 h-48 bg-red-500/10 rounded-[28px] border border-red-500/20 flex flex-col items-center justify-center gap-2">
            <div className="w-10 h-10 rounded-full bg-red-500/20 blur-sm"></div>
            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">HIGH</span>
          </div>
        </div>
      )
    },
    {
      tag: "Your Journey Starts Now",
      title: "Ready to Get Started?",
      description: "Log your first measurement in seconds. Set a goal, track your progress, and get personalised tips — all in one place.",
      icon: <Zap size={80} className="text-amber-400" />,
      glow: "bg-amber-500/20",
      image: (
        <div className="w-full aspect-square bg-[#1a2535] rounded-[48px] border border-white/5 relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-[#1AC0E6]/10 opacity-40"></div>
          <div className="relative z-10 w-24 h-24 bg-white rounded-[32px] shadow-2xl flex items-center justify-center rotate-12">
            <Sparkles size={48} className="text-[#1AC0E6]" />
          </div>
          <div className="absolute top-10 right-10 w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 blur-[1px]">
            <Heart size={24} className="text-red-400 fill-red-400" />
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="fixed inset-0 bg-slate-950 z-[200] flex flex-col p-8 transition-colors duration-700 overflow-hidden text-white">
      {/* Ambient Background Glow */}
      <div className={`fixed top-[-10%] left-[-10%] w-[80%] h-[50%] ${slides[step].glow} blur-[140px] pointer-events-none transition-all duration-1000`}></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <button
          onClick={handleBack}
          className={`text-white p-2 -ml-2 transition-all ${step === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1AC0E6] rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Gauge size={16} />
          </div>
          <span className="font-black text-xl tracking-tighter">BodyCheck</span>
        </div>
        <button
          onClick={onComplete}
          className="text-white/40 font-black text-[10px] tracking-[0.3em] uppercase py-2 px-4 hover:text-white transition-colors"
        >
          {step === slides.length - 1 ? "" : "Skip"}
        </button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-sm mx-auto w-full relative z-10">
        <div className="w-full mb-16 animate-in zoom-in-95 duration-700">
          {slides[step].image}
        </div>

        <div className="text-center space-y-4 mb-12 animate-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 mb-2">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">{slides[step].tag}</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-none">
            {slides[step].title}
          </h1>
          <p className="text-white/40 leading-relaxed font-bold px-4 text-sm">
            {slides[step].description}
          </p>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-3 mb-12 items-center">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-500 ${step === i ? 'w-10 h-1.5 bg-[#1AC0E6]' : 'w-2 h-2 bg-white/10'
                }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="w-full bg-white text-slate-900 py-6 rounded-[32px] font-black text-lg uppercase tracking-[0.2em] shadow-2xl active:scale-[0.98] flex items-center justify-center gap-3 group transition-all"
        >
          <span>{step === slides.length - 1 ? "Let's Go" : "Next"}</span>
          <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
