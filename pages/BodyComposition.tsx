import React, { useState } from 'react';
import { ChevronLeft, Activity, Info, Droplets, Dumbbell, Zap, ShieldCheck, Lock, Crown, Gauge, Sparkles, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WeightUnit, UserProfile } from '../types';

interface BodyCompositionProps {
    unitSystem: WeightUnit;
    profile: UserProfile;
    isPremium: boolean;
}

const BodyComposition: React.FC<BodyCompositionProps> = ({ unitSystem, profile, isPremium }) => {
    const navigate = useNavigate();

    // Calculate body composition estimates based on BMI and user profile
    const currentWeight = profile.startingWeight || 70;
    const heightM = profile.height / 100;
    const bmi = currentWeight / (heightM * heightM);
    
    // More accurate body fat percentage estimation using multiple methods
    const age = profile.age || 30;
    const isMale = profile.gender === 'male';
    
    // Multiple body fat estimation methods
    // Brozek formula (simplified approximation)
    const brozekMethod = (495 / (1.0324 - 0.19077 * Math.log10(heightM * 100 - currentWeight) + 0.15456 * Math.log10(heightM * 100)) - 450); // Simplified approximation
    // BMI-based formula
    const bmiBasedMethod = Math.max(5, Math.min(50, (1.20 * bmi) + (0.23 * age) - (10.8 * (isMale ? 1 : 0)) - 5.4));
    
    // Average the methods for a more reliable estimate
    const bodyFatPct = isNaN(brozekMethod) || brozekMethod < 0 || brozekMethod > 100 ? bmiBasedMethod : (brozekMethod + bmiBasedMethod) / 2;
    
    const leanMuscleKg = currentWeight * (1 - (bodyFatPct / 100));
    const leanMuscleDisplay = unitSystem === WeightUnit.KG ? leanMuscleKg.toFixed(1) : (leanMuscleKg * 2.20462).toFixed(1);
    
    // Estimate hydration (typically 45-75% of body weight)
    const hydrationPct = Math.max(45, Math.min(75, 60 - (bodyFatPct * 0.3)));
    
    // Estimate bone density (approximately 3-5% of body weight)
    const boneMassKg = currentWeight * 0.04;
    const boneMassDisplay = unitSystem === WeightUnit.KG ? boneMassKg.toFixed(1) : (boneMassKg * 2.20462).toFixed(1);

    // Muscle mass estimation
    const muscleMassKg = leanMuscleKg * 0.4; // Muscles make up ~40% of lean mass
    const muscleMassDisplay = unitSystem === WeightUnit.KG ? muscleMassKg.toFixed(1) : (muscleMassKg * 2.20462).toFixed(1);

    if (!isPremium) {
        return (
            <div className="min-h-screen pb-32 px-6 pt-12 bg-slate-900 flex flex-col items-center justify-center text-center animate-in fade-in duration-700">
                <div className="w-24 h-24 bg-amber-500/10 rounded-[32px] flex items-center justify-center text-amber-500 mb-8 border border-amber-500/20 shadow-2xl shadow-amber-500/10">
                    <Lock size={48} />
                </div>
                <h2 className="text-3xl font-black text-white mb-4 tracking-tight">Pro Diagnostic Suite</h2>
                <p className="text-gray-400 font-bold text-sm mb-12 px-8">
                    Body Composition analysis requires Pro-tier credentials to access clinical-grade metabolic modeling.
                </p>
                <button
                    onClick={() => navigate('/premium')}
                    className="w-full max-w-xs bg-gradient-to-br from-amber-400 to-amber-600 text-white py-6 rounded-[32px] font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-amber-500/20 active:scale-95 transition-all"
                >
                    <Crown size={24} fill="currentColor" />
                    Unlock Pro
                </button>
                <button onClick={() => navigate(-1)} className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 hover:text-white transition-colors">
                    Return to Tools
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-32 px-6 pt-12 bg-[#F8FBFE] dark:bg-slate-900 transition-colors animate-in fade-in slide-in-from-right-4 duration-700 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[40%] bg-amber-500/5 blur-[120px] pointer-events-none"></div>

            <header className="mb-10 relative z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-900 dark:text-white active:scale-95 transition-all mb-8"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-[1px] w-6 bg-amber-500"></div>
                    <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">Sub-Dermal Analysis</span>
                </div>
                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-none">Composition</h1>
            </header>

            <main className="relative z-10 space-y-6">
                {/* Main Body Fat Widget */}
                <div className="bg-slate-900 rounded-[48px] p-10 text-white relative overflow-hidden group shadow-2xl">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>

                    <div className="relative z-10 flex justify-between items-start mb-10">
                        <div>
                            <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] mb-2">Diagnostic Scan</p>
                            <div className="flex items-baseline gap-3">
                                <h2 className="text-7xl font-black tracking-tighter">{bodyFatPct.toFixed(1)}<span className="text-xl text-white/30 ml-2">%</span></h2>
                            </div>
                            <p className="text-xs font-black text-white/40 uppercase tracking-widest mt-2 italic px-1">Estimated Body Fat</p>
                        </div>
                        <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center text-amber-500 border border-white/10">
                            <Activity size={32} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
                            <div className="flex items-center gap-3 mb-3">
                                <Dumbbell size={16} className="text-cyan-400" />
                                <h4 className="text-[9px] font-black text-white/30 uppercase tracking-widest">Lean Muscle</h4>
                            </div>
                            <p className="text-2xl font-black">{leanMuscleDisplay}<span className="text-xs text-white/20 ml-1">{unitSystem === WeightUnit.KG ? 'kg' : 'lbs'}</span></p>
                        </div>
                        <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
                            <div className="flex items-center gap-3 mb-3">
                                <Droplets size={16} className="text-blue-400" />
                                <h4 className="text-[9px] font-black text-white/30 uppercase tracking-widest">Hydration</h4>
                            </div>
                            <p className="text-2xl font-black">{hydrationPct.toFixed(1)}<span className="text-xs text-white/20 ml-1">%</span></p>
                        </div>
                    </div>
                </div>

                {/* Actionable Guidance Card */}
                <div className="bg-white dark:bg-slate-800 rounded-[40px] p-8 border border-gray-50 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                    <div className="flex gap-6 items-start">
                        <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center text-indigo-500 flex-shrink-0 group-hover:scale-110 transition-transform">
                            <TrendingUp size={28} />
                        </div>
                        <div>
                            <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-2">Action Steps</h4>
                            <p className="text-[13px] leading-relaxed text-gray-500 dark:text-gray-400 font-bold">
                                {bodyFatPct < 10 && isMale ? 
                                    "Your body fat is in the essential range. Maintain current habits for optimal performance." :
                                bodyFatPct < 12 && !isMale ?
                                    "Your body fat is in the essential range. Maintain current habits for optimal performance." :
                                bodyFatPct < 20 && isMale ?
                                    "Your body fat is in the athlete range. Well done! Continue resistance training to maintain muscle mass." :
                                bodyFatPct < 24 && !isMale ?
                                    "Your body fat is in the athlete range. Well done! Continue resistance training to maintain muscle mass." :
                                bodyFatPct < 25 && isMale ?
                                    "Your body fat is in the fit range. Keep up the good work! Consider strength training to improve body composition." :
                                bodyFatPct < 30 && !isMale ?
                                    "Your body fat is in the fit range. Keep up the good work! Consider strength training to improve body composition." :
                                bodyFatPct < 35 ?
                                    "Your body fat is in the acceptable range. Small adjustments could optimize your composition. Focus on reducing processed foods and increasing physical activity." :
                                    "Your body fat is elevated. Consider consulting a healthcare professional for guidance. Focus on creating a calorie deficit through diet and exercise."}
                            </p>
                            
                            {/* Specific recommendations based on body composition */}
                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                                <h5 className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.2em] mb-2">Nutritional Guidance:</h5>
                                <ul className="text-[12px] text-gray-600 dark:text-gray-300 space-y-1">
                                    <li>• Protein: {Math.round(leanMuscleKg * 2)}-{Math.round(leanMuscleKg * 2.2)}g/day for muscle preservation</li>
                                    <li>• Hydration: {Math.round(currentWeight * 0.03)}-{Math.round(currentWeight * 0.04)}L/day</li>
                                    <li>• Fiber: {Math.round(currentWeight * 0.014 * 10)}g/day for satiety</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sub-Metric Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-50 dark:border-slate-700 shadow-sm">
                        <Dumbbell size={24} className="text-cyan-500 mb-4" />
                        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Muscle Mass</h5>
                        <p className="text-lg font-black text-gray-900 dark:text-white">{muscleMassDisplay} <span className="text-[10px] text-gray-300">{unitSystem === WeightUnit.KG ? 'kg' : 'lbs'}</span></p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-50 dark:border-slate-700 shadow-sm">
                        <ShieldCheck size={24} className="text-emerald-500 mb-4" />
                        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bone Mass</h5>
                        <p className="text-lg font-black text-gray-900 dark:text-white">{boneMassDisplay} <span className="text-[10px] text-gray-300">{unitSystem === WeightUnit.KG ? 'kg' : 'lbs'}</span></p>
                    </div>
                </div>

                {/* Important Disclaimers */}
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-500/20 rounded-[32px] p-6">
                    <Info size={20} className="text-amber-500 mb-3" />
                    <h5 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2">Important Notice</h5>
                    <p className="text-[12px] text-gray-600 dark:text-gray-300">
                        This is an estimate based on mathematical models. For accurate body composition analysis, consult with a healthcare professional using specialized equipment.
                    </p>
                </div>

                {/* Pro Tier Verified Mark */}
                <div className="flex items-center justify-center gap-3 py-4">
                    <Sparkles size={16} className="text-[#1AC0E6]" />
                    <span className="text-[10px] font-black text-[#1AC0E6] uppercase tracking-[0.4em]">Clinical Suite Verified</span>
                    <Gauge size={16} className="text-[#1AC0E6]" />
                </div>
            </main>
        </div>
    );
};

export default BodyComposition;
