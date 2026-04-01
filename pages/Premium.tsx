import React, { useState } from 'react';
import { ChevronLeft, Crown, CheckCircle2, Crown as CrownIcon, Sparkles, Zap, Activity, PieChart, Download, Globe, ArrowRight, Gift, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PremiumProps {
    onUpgrade: (plan: 'monthly' | 'quarterly' | 'lifetime') => void;
}

const Premium: React.FC<PremiumProps> = ({ onUpgrade }) => {
    const navigate = useNavigate();
    const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly' | 'lifetime'>('quarterly');

    const features = [
        { title: 'Calorie & Macro Tracker', desc: 'Breakdown of Carbs, Protein, and Fats for Bulking or Cutting.', icon: PieChart, color: 'text-purple-500' },
        { title: 'Body Composition Suite', desc: 'Track Body Fat %, Waist-to-Hip ratio, and Lean Muscle Mass.', icon: Activity, color: 'text-amber-500' },
        { title: 'Unlimited Logging', desc: 'Daily weight, water intake, and exercise logs without limits.', icon: Zap, color: 'text-emerald-500' },
        { title: 'Exportable Health Reports', desc: 'Generate professional PDF reports for your doctor or trainer.', icon: Download, color: 'text-cyan-500' },
        { title: 'Nigerian Food Database', desc: 'Early access to local food database (coming soon) at no extra cost.', icon: Globe, color: 'text-orange-500' }
    ];

    const plans = [
        { id: 'monthly', name: 'Monthly Pro', price: '₦2,500', period: 'Every 30 days', save: 'For those testing the waters' },
        { id: 'quarterly', name: 'Quarterly Pro', price: '₦7,000', period: 'Every 3 months', save: 'Most Popular: Perfect for a 90-day transformation', isPopular: true },
        { id: 'lifetime', name: 'Lifetime Access', price: '₦30,000', period: 'One-time', save: 'Pay once, own it forever (Best value)' },
    ];

    const handleUpgrade = () => {
        onUpgrade(selectedPlan);
        navigate('/');
    };

    return (
        <div className="min-h-screen pb-32 px-6 pt-12 bg-slate-900 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-700 relative overflow-hidden text-white">
            {/* Ambient Background Aura */}
            <div className="fixed top-[-10%] left-[-10%] w-[60%] h-[40%] bg-[#1AC0E6]/10 blur-[140px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-20%] w-[60%] h-[40%] bg-amber-500/10 blur-[140px] pointer-events-none"></div>

            <header className="mb-12 relative z-10 flex justify-between items-start">
                <button
                    onClick={() => navigate(-1)}
                    className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white active:scale-95 transition-all"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="text-right">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 rounded-full border border-amber-500/30 mb-2">
                        <CrownIcon size={12} className="text-amber-400 fill-amber-400" />
                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Limited Genesis Offer</span>
                    </div>
                </div>
            </header>

            <main className="relative z-10">
                <div className="text-center mb-16 px-4">
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-amber-500/20 rotate-12 group transition-transform hover:rotate-0 duration-500">
                        <Crown size={48} className="text-white fill-white/20" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight leading-none mb-4">Upgrade to Pro Fitness</h1>
                    <p className="text-white/40 font-bold text-sm max-w-[280px] mx-auto leading-relaxed">
                        Unlock automation, deep insights, and goal achievement features. Go beyond basic calculations.
                    </p>
                </div>

                {/* Feature Matrix */}
                <div className="space-y-6 mb-16">
                    {features.map((f, i) => (
                        <div key={i} className="flex gap-6 items-start animate-in slide-in-from-left-4 duration-1000" style={{ animationDelay: `${i * 150}ms` }}>
                            <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${f.color} flex-shrink-0 shadow-xl shadow-black/20`}>
                                <f.icon size={28} />
                            </div>
                            <div>
                                <h4 className="text-base font-black tracking-tight mb-1">{f.title}</h4>
                                <p className="text-xs font-bold text-white/40 leading-relaxed">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Plan Selector */}
                <div className="grid grid-cols-1 gap-4 mb-10">
                    {plans.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => setSelectedPlan(p.id as any)}
                            className={`p-6 rounded-[32px] border-2 text-left relative transition-all active:scale-[0.98] ${selectedPlan === p.id ? 'border-amber-500 bg-amber-500/5 shadow-2xl shadow-amber-500/10' : 'border-white/5 bg-white/5 opacity-60'}`}
                        >
                            <div className="flex justify-between items-center relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPlan === p.id ? 'border-amber-500 bg-amber-500' : 'border-white/20'}`}>
                                        {selectedPlan === p.id && <CheckCircle2 size={14} className="text-white" />}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black tracking-tight">{p.name}</h4>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Billed {p.period}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-black tracking-tighter">{p.price}</p>
                                    {p.save && <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{p.save}</p>}
                                </div>
                            </div>
                            {p.isPopular && (
                                <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-amber-500 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-lg">
                                    Most Popular
                                </div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Action CTA */}
                <button
                    onClick={handleUpgrade}
                    className="w-full bg-white text-slate-900 py-8 rounded-[48px] font-black text-xl uppercase tracking-[0.2em] flex items-center justify-center gap-4 shadow-2xl active:scale-[0.98] transition-all group"
                >
                    Unlock Pro Fitness <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
                </button>

                <p className="text-center text-white/20 text-[9px] font-black uppercase tracking-widest mt-8 flex items-center justify-center gap-2">
                    <Star size={10} fill="currentColor" />
                    Secure checkout. Cancel monthly or quarterly anytime.
                    <Star size={10} fill="currentColor" />
                </p>

                {/* Secondary Gifting Option */}
                <button className="w-full mt-6 py-4 flex items-center justify-center gap-3 text-white/40 hover:text-white transition-colors">
                    <Gift size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Gift a Pro Membership</span>
                </button>
            </main>
        </div>
    );
};

export default Premium;
