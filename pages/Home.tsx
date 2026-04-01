import React, { useState } from 'react';
import { ChevronRight, History, Target, Lightbulb, Flame, Scale, Trophy, PartyPopper, RefreshCw, Crown, Sparkles, Activity, Gauge } from 'lucide-react';
import { BMIEntry, WeightUnit, BMIStatus, UserProfile } from '../types';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
    entries: BMIEntry[];
    dailyTip: string;
    profile: UserProfile;
    unitSystem: WeightUnit;
    onRefreshTip: () => Promise<void>;
}

const Home: React.FC<HomeProps> = ({ entries, dailyTip, profile, unitSystem, onRefreshTip }) => {
    const navigate = useNavigate();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const latestEntry = entries[0];

    // Goal Progress Calculation
    const calculateGoalProgress = () => {
        if (!profile.targetWeight || !profile.startingWeight || !latestEntry) return { pct: 0, remaining: '0' };

        const current = latestEntry.weight;
        const totalDist = Math.abs(profile.startingWeight - profile.targetWeight);

        // If starting and target are the same, check if current matches
        if (totalDist === 0) {
            const isAtGoal = Math.abs(current - profile.targetWeight) < 0.1; // Within 0.1kg tolerance
            return {
                pct: isAtGoal ? 100 : 0,
                remaining: Math.abs(current - profile.targetWeight).toFixed(1),
                isGoalMet: isAtGoal,
                isSameStartAndTarget: true
            };
        }

        const distDone = Math.abs(profile.startingWeight - current);
        let pct = Math.round((distDone / totalDist) * 100);
        pct = Math.min(Math.max(pct, 0), 100);

        const isGoalMet = (current <= profile.targetWeight && profile.startingWeight > profile.targetWeight) ||
            (current >= profile.targetWeight && profile.startingWeight < profile.targetWeight);

        return {
            pct,
            remaining: Math.abs(current - profile.targetWeight).toFixed(1),
            isGoalMet,
            isSameStartAndTarget: false
        };
    };

    const progress = calculateGoalProgress();

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await onRefreshTip();
        setTimeout(() => setIsRefreshing(false), 500);
    };

    const getStatusTheme = (status: BMIStatus) => {
        switch (status) {
            case BMIStatus.NORMAL: return { color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', shadow: 'shadow-emerald-500/10' };
            case BMIStatus.UNDERWEIGHT: return { color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', shadow: 'shadow-yellow-500/10' };
            case BMIStatus.OVERWEIGHT: return { color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20', shadow: 'shadow-orange-500/10' };
            case BMIStatus.OBESE: return { color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', shadow: 'shadow-red-500/10' };
            default: return { color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20', shadow: 'shadow-gray-400/10' };
        }
    };

    return (
        <div className="pb-32 px-6 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 bg-[#F8FBFE] dark:bg-slate-900 transition-colors overflow-hidden relative">
            {/* Ambient Background Glows */}
            <div className="fixed top-[-10%] right-[-10%] w-[60%] h-[40%] bg-cyan-400/5 blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] left-[-10%] w-[60%] h-[40%] bg-blue-500/5 blur-[120px] pointer-events-none"></div>

            {/* Minimal Greeting */}
            <div className="flex items-center justify-between mb-6 px-1">
                <div>
                    <p className="text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] mb-0.5">Welcome back</p>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Hi, {profile.name}!</h2>
                </div>
                <button
                    onClick={() => navigate('/profile')}
                    className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1AC0E6] to-[#0D9488] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-cyan-500/20 active:scale-95 transition-all"
                >
                    {profile.name.charAt(0).toUpperCase()}
                </button>
            </div>

            <main className="space-y-6 relative z-10">
                {/* Visual BMI Readout Widget - Empty State or Data */}
                {!latestEntry ? (
                    <div className="bg-gradient-to-br from-[#1AC0E6] to-[#0D9488] rounded-[40px] p-8 shadow-2xl shadow-cyan-500/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-8 -mb-8 blur-2xl"></div>

                        <div className="relative z-10 text-center py-6">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/30">
                                <Activity size={40} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">Start Your Journey</h3>
                            <p className="text-white/70 text-sm font-bold mb-6">Track your first BMI measurement to unlock insights</p>
                            <button
                                onClick={() => navigate('/bmi-calculator')}
                                className="bg-white text-[#1AC0E6] px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all"
                            >
                                Take First Measurement
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white dark:bg-slate-800 rounded-[40px] p-8 border border-gray-50 dark:border-slate-700 shadow-2xl shadow-gray-200/20 dark:shadow-none relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

                        <div className="relative z-10 flex justify-between items-start mb-6">
                            <div>
                                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] block mb-2">Metrics Analysis</span>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-7xl font-black text-gray-900 dark:text-white tracking-tighter">
                                        {latestEntry.bmi.toFixed(1)}
                                    </span>
                                    <span className="text-sm font-black text-[#1AC0E6] uppercase tracking-widest italic opacity-60">BMI Score</span>
                                </div>
                            </div>
                            <div className="w-16 h-16 bg-cyan-50 dark:bg-cyan-900/20 rounded-3xl flex items-center justify-center text-[#1AC0E6]">
                                <Gauge size={32} strokeWidth={1.5} />
                            </div>
                        </div>

                        <div className="relative z-10 flex items-center justify-between">
                            <div className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full border ${getStatusTheme(latestEntry.status).bg} ${getStatusTheme(latestEntry.status).border} ${getStatusTheme(latestEntry.status).color} backdrop-blur-sm transition-all`}>
                                <div className="w-2.5 h-2.5 rounded-full bg-current animate-pulse"></div>
                                <span className="text-xs font-black uppercase tracking-widest">{latestEntry.status.replace('_', ' ')}</span>
                            </div>

                            <button
                                onClick={() => navigate('/trends')}
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#1AC0E6] hover:brightness-90 transition-all"
                            >
                                Insight Hub <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                {/* Goal Nudge when no target is set */}
                {!profile.targetWeight && (
                    <button
                        onClick={() => navigate('/profile')}
                        className="w-full bg-white dark:bg-slate-800 rounded-[32px] p-5 border-2 border-dashed border-gray-200 dark:border-slate-700 flex items-center justify-between text-left group active:scale-[0.98] transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl flex items-center justify-center text-[#1AC0E6]">
                                <Target size={24} />
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-gray-900 dark:text-white">Set your weight goal</h4>
                                <p className="text-xs font-bold text-gray-400">Track your transformation progress</p>
                            </div>
                        </div>
                        <ChevronRight size={18} className="text-gray-300 group-hover:text-cyan-500 transition-colors" />
                    </button>
                )}

                {/* Progress Infographic */}
                {profile.targetWeight && (
                    <div className={`relative overflow-hidden rounded-[40px] p-8 border ${progress.isGoalMet ? 'bg-gradient-to-br from-[#1AC0E6] to-[#0D9488] border-transparent text-white' : 'bg-[#1a2535] border-white/5 text-white shadow-2xl'}`}>
                        {progress.isGoalMet ? (
                            <div className="flex flex-col items-center text-center py-2 animate-in slide-in-from-bottom-4 duration-1000">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-[28px] flex items-center justify-center mb-6 shadow-xl rotate-12">
                                    <Trophy size={48} className="text-white fill-white/20" />
                                </div>
                                <h3 className="text-3xl font-black mb-2 tracking-tight">Ascension Complete!</h3>
                                <p className="text-white/60 font-black text-[10px] uppercase tracking-[0.3em] mb-6">Target weight reached & maintained</p>
                                <div className="bg-white/20 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-white/20 text-xs font-black">
                                    CURRENTLY {latestEntry?.weight} {latestEntry?.unit}
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight mb-1">Body Transformation</h3>
                                        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Trajectory Analysis</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-3xl font-black text-[#1AC0E6]">{progress.pct}%</p>
                                            <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Efficiency</p>
                                        </div>
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                                            <Target size={24} className="text-[#1AC0E6]" />
                                        </div>
                                    </div>
                                </div>

                                <div className="h-4 bg-white/5 rounded-full mb-8 relative group overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-cyan-400 via-[#1AC0E6] to-[#0D9488] transition-all duration-1000 ease-out rounded-full relative"
                                        style={{ width: `${progress.pct}%` }}
                                    >
                                        <div className="absolute top-0 right-0 h-full w-8 bg-white/20 skew-x-12 translate-x-4 animate-pulse"></div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                    <div className="text-center">
                                        <p className="text-[9px] font-black text-white/30 uppercase tracking-tighter mb-1">Origin</p>
                                        <p className="text-sm font-black">{profile.startingWeight} {unitSystem === WeightUnit.LBS ? 'lbs' : 'kg'}</p>
                                    </div>
                                    <div className="text-center bg-white/5 rounded-2xl py-2 px-3 border border-white/5">
                                        <p className="text-[9px] font-black text-[#1AC0E6] uppercase tracking-tighter mb-1">Gap</p>
                                        <p className="text-sm font-black text-[#1AC0E6]">{progress.remaining}kg</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[9px] font-black text-white/30 uppercase tracking-tighter mb-1">Target</p>
                                        <p className="text-sm font-black">{profile.targetWeight} {unitSystem === WeightUnit.LBS ? 'lbs' : 'kg'}</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Intelligent Insights Section */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => navigate('/calories')}
                        className="bg-white dark:bg-slate-800 p-6 rounded-[40px] border border-gray-50 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 transition-all text-left group"
                    >
                        <div className="w-14 h-14 bg-orange-50 dark:bg-orange-900/10 rounded-2xl flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
                            <Flame size={28} />
                        </div>
                        <h4 className="text-sm font-black text-gray-900 dark:text-white mb-1">Metabolic Rate</h4>
                        <p className="text-[10px] font-black text-[#8E99AF] dark:text-gray-500 uppercase tracking-widest truncate">
                            {profile.calorieGoal ? `${profile.calorieGoal} kcal/day` : 'Set Target'}
                        </p>
                    </button>

                    <button
                        onClick={() => navigate('/ideal-weight')}
                        className="bg-white dark:bg-slate-800 p-6 rounded-[40px] border border-gray-50 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all text-left group"
                    >
                        <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                            <Scale size={28} />
                        </div>
                        <h4 className="text-sm font-black text-gray-900 dark:text-white mb-1">Ideal Balance</h4>
                        <p className="text-[10px] font-black text-[#8E99AF] dark:text-gray-500 uppercase tracking-widest truncate">
                            {(() => {
                                const hM = profile.height / 100;
                                const min = (18.5 * hM * hM).toFixed(1);
                                const max = (25.0 * hM * hM).toFixed(1);
                                return `${min}–${max} kg`;
                            })()}
                        </p>
                    </button>
                </div>

                {/* Actionable Health Insights */}
                <div className="bg-gradient-to-br from-[#EBFBFE] to-cyan-50 dark:from-slate-800 dark:to-slate-800/60 rounded-[40px] p-8 border border-cyan-100 dark:border-slate-700 relative overflow-hidden group/insight">
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl"></div>
                    <div className="flex gap-6 items-start relative z-10">
                        <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-3xl flex items-center justify-center text-[#1AC0E6] shadow-xl shadow-cyan-500/10 flex-shrink-0 group-hover/insight:rotate-[360deg] transition-transform duration-1000">
                            <Sparkles size={28} />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.3em]">Clinical Insights</h4>
                                <button onClick={handleRefresh} disabled={isRefreshing} className="text-gray-400 hover:text-cyan-500 transition-colors">
                                    <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
                                </button>
                            </div>
                            <p className="text-[13px] leading-relaxed text-gray-600 dark:text-gray-400 font-bold">
                                {isRefreshing ? 'Generating clinical recommendations...' : dailyTip}
                            </p>

                            {/* Quick Action Guide */}
                            {latestEntry && (
                                <div className="mt-4 pt-4 border-t border-cyan-100 dark:border-slate-700">
                                    <h5 className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-2">Immediate Actions</h5>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="text-[9px] font-bold px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full">
                                            {latestEntry.status === BMIStatus.UNDERWEIGHT ? 'Increase calories' :
                                                latestEntry.status === BMIStatus.NORMAL ? 'Maintain habits' :
                                                    latestEntry.status === BMIStatus.OVERWEIGHT ? 'Reduce portions' :
                                                        'Consult specialist'}
                                        </span>
                                        <span className="text-[9px] font-bold px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full">
                                            Track macros
                                        </span>
                                        <span className="text-[9px] font-bold px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full">
                                            {latestEntry.bmi > 25 ? 'Monitor activity' : 'Stay active'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Primary Action Zone */}
                <button
                    onClick={() => navigate('/bmi-calculator')}
                    className="w-full bg-slate-900 dark:bg-[#1AC0E6] text-white p-8 rounded-[48px] shadow-2xl shadow-cyan-500/20 active:scale-[0.98] transition-all relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-center relative z-10">
                        <div className="text-left">
                            <h3 className="text-2xl font-black mb-1 uppercase tracking-tight">Calculate My BMI</h3>
                            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Log your weight & check status</p>
                        </div>
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-[32px] flex items-center justify-center border border-white/20">
                            <Activity size={32} />
                        </div>
                    </div>
                </button>

                {/* Premium Banner */}
                {(!profile.subscription || profile.subscription.plan === 'free') && (
                    <div
                        onClick={() => navigate('/premium')}
                        className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-[40px] p-8 mt-4 shadow-xl shadow-amber-500/10 relative overflow-hidden cursor-pointer active:scale-95 transition-all group"
                    >
                        <div className="absolute top-[-20%] right-[-20%] w-[120px] h-[120px] bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center text-white border border-white/30 rotate-3">
                                <Crown size={32} fill="white" className="drop-shadow-lg" />
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-black">Upgrade to Pro Fitness</h3>
                                <p className="text-white/80 text-xs font-black uppercase tracking-widest mt-1">Unlimited logs, macros & more</p>
                            </div>
                            <div className="ml-auto w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
                                <ChevronRight size={24} strokeWidth={3} />
                            </div>
                        </div>
                    </div>
                )}
                {/* Medical Disclaimer */}
                <div className="flex flex-col items-center justify-center gap-2 pt-8 pb-4 opacity-40">
                    <div className="flex items-center gap-2">
                        <Activity size={12} className="text-gray-400" />
                        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest text-center">
                            Informational Purpose Only • Consult a Physician
                        </span>
                    </div>
                    <p className="text-[8px] text-gray-400 text-center leading-relaxed px-10">
                        BMI is a screening tool, not diagnostic. Results do not account for muscle mass, bone density, or ethnicity-specific risk factors without a professional clinical assessment.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Home;
