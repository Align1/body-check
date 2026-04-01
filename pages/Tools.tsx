import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Scale, Flame, ChevronRight, PieChart, Activity, Download, Dumbbell, Droplets, Crown, Lock, Globe, Sparkles, ShieldCheck, Gauge } from 'lucide-react';
import { UserProfile } from '../types';

interface ToolsProps {
    profile: UserProfile;
}

const Tools: React.FC<ToolsProps> = ({ profile }) => {
    const isPremium = !!profile.subscription && profile.subscription.plan !== 'free';
    const navigate = useNavigate();

    const sections = [
        {
            name: "Basic Vitality",
            tools: [
                {
                    title: 'BMI Calculator',
                    description: 'Instant results with health category',
                    path: '/bmi-calculator',
                    icon: Calculator,
                    color: 'text-blue-500',
                    bg: 'bg-blue-500/10',
                    tag: 'FREE'
                },
                {
                    title: 'Ideal Weight',
                    description: 'Based on height and body frame',
                    path: '/ideal-weight',
                    icon: Scale,
                    color: 'text-emerald-500',
                    bg: 'bg-emerald-500/10',
                    tag: 'FREE'
                },
                {
                    title: 'Daily Calorie Need',
                    description: 'BMR & TDEE maintenance calories',
                    path: '/calories',
                    icon: Flame,
                    color: 'text-orange-500',
                    bg: 'bg-orange-500/10',
                    tag: 'FREE'
                }
            ]
        },
        {
            name: "Pro Fitness Suite",
            isPremium: true,
            tools: [
                {
                    title: 'Body Composition',
                    description: 'Body Fat %, Lean Muscle & Bone Mass',
                    path: '/body-composition',
                    icon: Activity,
                    color: 'text-amber-500',
                    bg: 'bg-amber-500/10',
                    tag: 'PREMIUM',
                    isLocked: !isPremium
                },
                {
                    title: 'Calorie & Macro Tracker',
                    description: 'Carbs, Protein & Fats for your goals',
                    path: '/calories',
                    icon: PieChart,
                    color: 'text-purple-500',
                    bg: 'bg-purple-500/10',
                    tag: 'PRO',
                    isLocked: !isPremium
                },
                {
                    title: 'Health Reports',
                    description: 'Exportable PDF for your doctor or trainer',
                    path: '/trends',
                    icon: Download,
                    color: 'text-cyan-500',
                    bg: 'bg-cyan-500/10',
                    tag: 'PRO',
                    isLocked: !isPremium
                }
            ]
        }
    ];

    return (
        <div className="pb-32 px-6 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 bg-[#F8FBFE] dark:bg-slate-900 transition-colors relative overflow-hidden">
            {/* Ambient Background Blur */}
            <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[40%] bg-blue-500/5 blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[40%] bg-cyan-500/5 blur-[120px] pointer-events-none"></div>

            <header className="mb-10 px-1 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-[1px] w-6 bg-cyan-500"></div>
                    <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.4em]">Resource Hub</span>
                </div>
                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-none mb-4">Scientific Tools</h1>
                <div className="flex items-center gap-3 px-4 py-2 bg-white dark:bg-slate-800 rounded-full border border-gray-100 dark:border-slate-700 w-fit shadow-sm">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Medical Grade Formulas</span>
                </div>
            </header>

            <main className="relative z-10 space-y-10">
                {sections.map((section, sidx) => (
                    <div key={sidx} className="animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: `${sidx * 150}ms` }}>
                        <div className="flex items-center justify-between px-2 mb-4">
                            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tighter flex items-center gap-2">
                                {section.name}
                                {section.isPremium && <Sparkles size={14} className="text-amber-500 fill-amber-500/20" />}
                            </h3>
                            {section.isPremium && !isPremium && (
                                <button onClick={() => navigate('/premium')} className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Upgrade to Unlock</button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {section.tools.map((tool, tidx) => (
                                <button
                                    key={tidx}
                                    onClick={() => navigate(tool.isLocked ? '/premium' : tool.path)}
                                    className={`w-full p-6 rounded-[36px] transition-all flex items-center justify-between group relative overflow-hidden border ${tool.isLocked
                                        ? 'bg-white/40 dark:bg-slate-800/40 border-gray-100 dark:border-slate-700 opacity-80 backdrop-blur-sm'
                                        : 'bg-white dark:bg-slate-800 border-gray-50 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-cyan-500/5'}`}
                                >
                                    <div className="flex items-center gap-5">
                                        <div className={`w-16 h-16 ${tool.bg} ${tool.color} rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                                            {tool.isLocked ? <Lock size={28} /> : <tool.icon size={32} strokeWidth={1.5} />}
                                        </div>
                                        <div className="text-left">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`text-[9px] font-black tracking-[0.2em] uppercase ${tool.isLocked ? 'text-amber-500' : 'text-gray-300 dark:text-gray-600'}`}>{tool.tag}</span>
                                                {tool.isLocked && <div className="h-1 w-1 rounded-full bg-amber-500"></div>}
                                            </div>
                                            <h4 className="text-lg font-black text-gray-900 dark:text-white leading-tight mb-0.5">{tool.title}</h4>
                                            <p className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-tight">{tool.description}</p>
                                        </div>
                                    </div>

                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${tool.isLocked ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-500' : 'bg-gray-50 dark:bg-slate-900 text-gray-300 group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-cyan-500'}`}>
                                        {tool.isLocked ? <Crown size={18} fill="currentColor" /> : <ChevronRight size={20} />}
                                    </div>

                                    {/* Locked State Overlay Accent */}
                                    {tool.isLocked && (
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Technical Footnote / Diagnostic Widget */}
                <div className="bg-slate-900 rounded-[48px] p-8 text-white relative overflow-hidden group shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                            <Gauge size={32} className="text-[#1AC0E6]" />
                        </div>
                        <h4 className="text-2xl font-black mb-2 tracking-tight">Built on Trusted Standards</h4>
                        <p className="text-white/50 text-[13px] font-bold leading-relaxed mb-8">
                            Every formula in BodyCheck follows <span className="text-white">World Health Organization (WHO)</span> guidelines and the <span className="text-white">Mifflin-St Jeor</span> equation for calorie needs. Your data is stored privately on your device only.
                        </p>
                        <div className="flex items-center gap-4 py-4 px-6 bg-white/5 rounded-3xl border border-white/10 w-fit group-hover:border-cyan-500/30 transition-colors">
                            <ShieldCheck size={16} className="text-cyan-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1AC0E6]">Data Stored Locally &amp; Privately</span>
                        </div>
                    </div>

                    {/* Abstract Grid Pattern */}
                    <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                        <div className="grid grid-cols-4 gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => <div key={i} className="w-8 h-8 rounded-lg border border-white"></div>)}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Tools;
