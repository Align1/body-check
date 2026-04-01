import React, { useState } from 'react';
import { ChevronLeft, Calendar, Users, Scale, ArrowRight, Activity, Mail, Lock, UserCircle, ShieldCheck, Heart, Sparkles, Gauge } from 'lucide-react';

interface AuthProps {
    onComplete: (profile: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onComplete }) => {
    const [isLogin, setIsLogin] = useState(false);
    const [signupStep, setSignupStep] = useState(1);

    // Auth fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    // Profile fields for signup
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [height, setHeight] = useState('175');
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ft-in'>('cm');
    const [weight, setWeight] = useState('70');
    const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');

    const handleAction = () => {
        if (!isLogin && signupStep < 3) {
            setSignupStep(signupStep + 1);
            return;
        }

        const profile = {
            name: name || email.split('@')[0] || 'User',
            email,
            age: parseInt(age) || 25,
            gender: gender || 'male',
            height: parseFloat(height),
            heightUnit,
            startingWeight: parseFloat(weight),
            weightUnit,
            calorieGoal: 0,
            subscription: { plan: 'free' }
        };
        onComplete(profile);
    };

    const handleBack = () => {
        if (signupStep > 1) {
            setSignupStep(signupStep - 1);
        } else {
            setIsLogin(!isLogin);
        }
    };

    return (
        <div className="fixed inset-0 bg-[#F8FBFE] dark:bg-slate-950 z-[250] flex flex-col transition-colors overflow-hidden text-gray-900 dark:text-white">
            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[40%] bg-cyan-400/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full"></div>
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-12 pb-4">
                <button
                    onClick={handleBack}
                    className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-gray-100 dark:border-slate-800 flex items-center justify-center text-gray-900 dark:text-white active:scale-95 transition-transform"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.4em]">
                        {isLogin ? 'AUTHENTICATION' : `SUBSCRIPTION STEP ${signupStep}/3`}
                    </span>
                    {!isLogin && (
                        <div className="flex gap-2 mt-2">
                            {[1, 2, 3].map(s => (
                                <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${signupStep === s ? 'w-8 bg-cyan-500' : 'w-2 bg-gray-200 dark:bg-slate-800'}`}></div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="w-12"></div>
            </div>

            <main className="relative z-10 flex-1 px-8 pb-10 overflow-y-auto">
                <header className="py-10">
                    <h1 className="text-4xl font-black mb-3 tracking-tighter leading-none">
                        {isLogin ? 'Access Node' : signupStep === 1 ? 'Create Profile' : signupStep === 2 ? 'Body Metrics' : 'Confirm Sync'}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-500 font-bold text-sm tracking-tight leading-relaxed">
                        {isLogin
                            ? 'Login to resume your physiological tracking.'
                            : signupStep === 1 ? 'Initialize your evolutionary health credentials.'
                                : signupStep === 2 ? 'Required inputs for clinical-grade diagnostic modeling.'
                                    : 'Synchronize your biological data to the cloud.'}
                    </p>
                </header>

                <div className="space-y-6">
                    {/* Step 1: Account or Login */}
                    {(isLogin || signupStep === 1) && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="group relative">
                                <div className="absolute inset-y-0 left-6 flex items-center text-gray-400 dark:text-gray-600 group-focus-within:text-cyan-500 transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Medical Email Node"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[28px] pl-16 pr-6 py-6 text-gray-900 dark:text-white font-black focus:border-[#1AC0E6]/30 outline-none transition-all shadow-sm placeholder:text-gray-300 dark:placeholder:text-gray-700"
                                />
                            </div>
                            {!isLogin && (
                                <div className="group relative">
                                    <div className="absolute inset-y-0 left-6 flex items-center text-gray-400 dark:text-gray-600 group-focus-within:text-cyan-500 transition-colors">
                                        <UserCircle size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Legal Full Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[28px] pl-16 pr-6 py-6 text-gray-900 dark:text-white font-black focus:border-[#1AC0E6]/30 outline-none transition-all shadow-sm placeholder:text-gray-300 dark:placeholder:text-gray-700"
                                    />
                                </div>
                            )}
                            <div className="group relative">
                                <div className="absolute inset-y-0 left-6 flex items-center text-gray-400 dark:text-gray-600 group-focus-within:text-cyan-500 transition-colors">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    placeholder="Encrypted Access Key"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[28px] pl-16 pr-6 py-6 text-gray-900 dark:text-white font-black focus:border-[#1AC0E6]/30 outline-none transition-all shadow-sm placeholder:text-gray-300 dark:placeholder:text-gray-700"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 2: Body Metrics */}
                    {!isLogin && signupStep === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            {/* Gender Selection */}
                            <div className="flex gap-4">
                                {['male', 'female'].map((g) => (
                                    <button
                                        key={g}
                                        onClick={() => setGender(g)}
                                        className={`flex-1 p-8 rounded-[40px] border-2 transition-all flex flex-col items-center gap-3 ${gender === g ? 'bg-cyan-500/5 border-cyan-500 text-cyan-500' : 'bg-white dark:bg-slate-900 border-transparent text-gray-300 dark:text-gray-700'}`}
                                    >
                                        <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm">
                                            {g === 'male' ? <Users size={28} /> : <UserCircle size={28} />}
                                        </div>
                                        <span className="font-black text-[10px] uppercase tracking-[0.2em]">{g}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-sm transition-all group focus-within:border-cyan-500/30">
                                    <label className="text-[9px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest block mb-4">Chronological Age</label>
                                    <div className="flex items-center gap-3">
                                        <Calendar size={20} className="text-cyan-500" />
                                        <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full bg-transparent text-3xl font-black text-gray-900 dark:text-white outline-none" placeholder="28" />
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-sm transition-all group focus-within:border-cyan-500/30">
                                    <label className="text-[9px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest block mb-4">Initial Mass ({weightUnit})</label>
                                    <div className="flex items-center gap-3">
                                        <Scale size={20} className="text-cyan-500" />
                                        <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full bg-transparent text-3xl font-black text-gray-900 dark:text-white outline-none" placeholder="72" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-sm transition-all group focus-within:border-cyan-500/30">
                                <div className="flex justify-between items-center mb-6">
                                    <label className="text-[9px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest block">Anatomical Height</label>
                                    <div className="flex bg-gray-50 dark:bg-slate-800 p-1 rounded-full border border-gray-100 dark:border-slate-700">
                                        <button onClick={() => setHeightUnit('cm')} className={`px-5 py-2 rounded-full text-[9px] font-black tracking-widest transition-all ${heightUnit === 'cm' ? 'bg-[#1AC0E6] text-white shadow-xl' : 'text-gray-400'}`}>CM</button>
                                        <button onClick={() => setHeightUnit('ft-in')} className={`px-5 py-2 rounded-full text-[9px] font-black tracking-widest transition-all ${heightUnit === 'ft-in' ? 'bg-[#1AC0E6] text-white shadow-xl' : 'text-gray-400'}`}>FT</button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Gauge size={28} className="text-cyan-500" />
                                    <input type="text" value={height} onChange={e => setHeight(e.target.value)} className="w-full bg-transparent text-5xl font-black text-gray-900 dark:text-white outline-none tracking-tighter" placeholder="178" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirmation */}
                    {!isLogin && signupStep === 3 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="bg-slate-900 rounded-[48px] p-10 text-white relative overflow-hidden shadow-2xl border border-white/5">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/10">
                                        <ShieldCheck size={36} className="text-[#1AC0E6]" />
                                    </div>
                                    <h3 className="text-3xl font-black mb-3 tracking-tight">Biological Audit Complete</h3>
                                    <p className="text-white/40 text-[13px] font-bold leading-relaxed mb-8 italic uppercase tracking-widest">
                                        Integrity check: 100% verified. System ready for metabolic synchronization.
                                    </p>
                                    <div className="flex items-center gap-4 pt-8 border-t border-white/5">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3, 4].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-black text-cyan-400">+{i}k</div>)}
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#1AC0E6]">Diagnostic Network Active</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-5 shadow-sm">
                                <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-500 shrink-0 shadow-inner">
                                    <Sparkles size={28} />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-tighter text-base mb-1">Global Standard Compliance</h4>
                                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-600 leading-relaxed uppercase tracking-widest">Utilizing WHO clinical guidelines for calculation accuracy.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-10">
                        <button
                            onClick={handleAction}
                            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black py-8 rounded-[40px] shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-4 text-xl uppercase tracking-[0.2em]"
                        >
                            <span>{isLogin ? 'Establish Link' : signupStep === 3 ? 'Initiate Sync' : 'Proceed'}</span>
                            <ArrowRight size={28} strokeWidth={3} className="opacity-40" />
                        </button>
                    </div>

                    <div className="text-center pt-4">
                        <button
                            onClick={() => {
                                if (!isLogin) {
                                    if (signupStep > 1) setSignupStep(1);
                                    else setIsLogin(true);
                                } else {
                                    setIsLogin(false);
                                }
                            }}
                            className="text-gray-400 dark:text-gray-600 font-black text-[10px] uppercase tracking-[0.4em] py-6 hover:text-cyan-500 transition-colors"
                        >
                            {isLogin ? "Terminate / New Identity" : "Establish Secure Login"}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Auth;
