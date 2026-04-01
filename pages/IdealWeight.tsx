import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WeightUnit, UserProfile } from '../types';
import { GenderIconButton } from '../components/IconButton';

interface IdealWeightProps {
    unitSystem: WeightUnit;
    profile: UserProfile;
    onUpdateProfile: (profile: UserProfile) => void;
}

const IdealWeight: React.FC<IdealWeightProps> = ({ unitSystem, profile, onUpdateProfile }) => {
    const navigate = useNavigate();
    const [gender, setGender] = useState<'male' | 'female'>(profile.gender as 'male' | 'female' || 'male');
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ftin'>('cm');
    const [cmVal, setCmVal] = useState(profile.height?.toString() || '170');
    const [feetVal, setFeetVal] = useState('5');
    const [inchVal, setInchVal] = useState('7');
    const [age, setAge] = useState(profile.age?.toString() || '21');
    const [result, setResult] = useState<{ rangeLow: number; rangeHigh: number; lowKg: number; highKg: number; desc: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const calculateIdealWeight = () => {
        setError(null);
        
        let heightInches: number;
        if (heightUnit === 'ftin') {
            const ft = parseFloat(feetVal) || 0;
            const inch = parseFloat(inchVal) || 0;
            heightInches = ft * 12 + inch;
        } else {
            const cm = parseFloat(cmVal) || 0;
            heightInches = cm / 2.54;
        }

        // Validation
        if (!heightInches || heightInches <= 0) {
            setError('Please enter a valid height');
            return;
        }
        if (heightInches < 20 || heightInches > 120) {
            setError('Height must be reasonable (20-120 inches)');
            return;
        }

        // Devine formula
        const inchesOver5ft = Math.max(0, heightInches - 60);
        let idealKg: number;
        if (gender === 'male') {
            idealKg = 50 + 2.3 * inchesOver5ft;
        } else {
            idealKg = 45.5 + 2.3 * inchesOver5ft;
        }

        // Range ±5kg
        const lowLbs = Math.round((idealKg - 5) * 2.205);
        const highLbs = Math.round((idealKg + 5) * 2.205);
        const lowKg = Math.round(idealKg - 5);
        const highKg = Math.round(idealKg + 5);

        const desc = `Based on the Devine formula for a ${gender === 'male' ? 'male' : 'female'} at your height, a healthy ideal weight falls within this range. Individual factors like muscle mass and frame size may vary.`;

        setResult({ rangeLow: lowLbs, rangeHigh: highLbs, lowKg, highKg, desc });
    };

    return (
        <div className="min-h-screen pb-32 bg-[#F8FBFE] dark:bg-slate-900 transition-colors animate-in fade-in duration-500">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800 flex items-center justify-between px-5 py-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-slate-800 flex items-center justify-center text-gray-700 dark:text-white active:scale-95 transition-all">
                    <ChevronLeft size={20} />
                </button>
                <span className="font-[Nunito] font-black text-xl text-gray-900 dark:text-white tracking-tight">bodycheck</span>
                <div className="w-10" />
            </div>

            {/* Hero */}
            <div className="text-center px-6 pt-8 pb-5">
                <h1 className="font-[Nunito] font-black text-[32px] leading-tight text-gray-900 dark:text-white mb-3">
                    Ideal Body Weight<br />Calculator
                </h1>
                <p className="text-[15px] text-gray-500 dark:text-gray-400 leading-relaxed">
                    For accurate calculation, we need some basic info about you
                </p>
            </div>

            {/* Step 1: Sex */}
            <StepDivider step={1} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">What is your sex?</p>
                <div className="flex gap-3.5 justify-center">
                    <GenderIconButton
                        gender="male"
                        isSelected={gender === 'male'}
                        onClick={() => setGender('male')}
                        size="lg"
                    />
                    <GenderIconButton
                        gender="female"
                        isSelected={gender === 'female'}
                        onClick={() => setGender('female')}
                        size="lg"
                    />
                </div>
            </div>

            {/* Step 2: Age */}
            <StepDivider step={2} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">How old are you?</p>
                <div className="flex items-baseline justify-center gap-2.5">
                    <input type="number" value={age} onChange={e => setAge(e.target.value)} min={1} max={120}
                        className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[100px] text-center bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        style={{ borderBottom: '2.5px solid #29b6e8' }}
                    />
                    <span className="font-[Nunito] font-bold text-lg text-gray-400 dark:text-gray-500 mb-2">Years</span>
                </div>
            </div>

            {/* Step 3: Height */}
            <StepDivider step={3} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">How tall are you?</p>
                <div className="flex justify-center mb-5">
                    <div className="inline-flex bg-gray-100 dark:bg-slate-800 rounded-full p-1 gap-0.5">
                        <button onClick={() => setHeightUnit('cm')} className={`px-5 py-2 rounded-full font-[Nunito] font-bold text-[15px] transition-all ${heightUnit === 'cm' ? 'bg-[#29b6e8] text-white shadow-md shadow-cyan-500/30' : 'text-gray-400'}`}>cm</button>
                        <button onClick={() => setHeightUnit('ftin')} className={`px-5 py-2 rounded-full font-[Nunito] font-bold text-[15px] transition-all ${heightUnit === 'ftin' ? 'bg-[#29b6e8] text-white shadow-md shadow-cyan-500/30' : 'text-gray-400'}`}>ft/in</button>
                    </div>
                </div>
                {heightUnit === 'cm' ? (
                    <div className="flex items-baseline justify-center gap-2.5">
                        <input type="number" value={cmVal} onChange={e => setCmVal(e.target.value)} min={50} max={280}
                            className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[110px] text-center bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            style={{ borderBottom: '2.5px solid #29b6e8' }}
                        />
                        <span className="font-[Nunito] font-bold text-lg text-gray-400 dark:text-gray-500 mb-2">cm</span>
                    </div>
                ) : (
                    <div className="flex items-center justify-center gap-1.5">
                        <div className="flex items-baseline gap-2">
                            <input type="number" value={feetVal} onChange={e => setFeetVal(e.target.value)} min={1} max={9}
                                className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[80px] text-center bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                style={{ borderBottom: '2.5px solid #29b6e8' }}
                            />
                            <span className="font-[Nunito] font-bold text-lg text-gray-400 dark:text-gray-500 mb-2">ft</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <input type="number" value={inchVal} onChange={e => setInchVal(e.target.value)} min={0} max={11}
                                className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[80px] text-center bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                style={{ borderBottom: '2.5px solid #29b6e8' }}
                            />
                            <span className="font-[Nunito] font-bold text-lg text-gray-400 dark:text-gray-500 mb-2">in</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Result Card */}
            {result && (
                <div className="mx-6 mt-6 bg-gradient-to-br from-[#2d3a4a] to-[#1a2535] rounded-3xl p-7 text-center text-white animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <p className="text-[13px] font-semibold tracking-[1.5px] uppercase text-[#29b6e8] mb-2">Your Ideal Weight</p>
                    <p className="font-[Nunito] font-black text-[48px] leading-none mb-1.5">{result.rangeLow} – {result.rangeHigh}</p>
                    <p className="text-base text-white/60 mb-4">lbs  ({result.lowKg}–{result.highKg} kg)</p>
                    
                    {/* Actionable Guidance */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <h4 className="text-sm font-bold text-white mb-2">Achievement Strategy:</h4>
                        <ul className="text-xs text-white/80 space-y-1">
                            <li>• Gradual change: 0.5-1kg per week is sustainable</li>
                            <li>• Caloric deficit: 500-750 calories daily for weight loss</li>
                            <li>• Protein intake: 1.6-2.2g per kg body weight to preserve muscle</li>
                            <li>• Track progress: Weekly weigh-ins at consistent time</li>
                        </ul>
                    </div>
                    
                    <p className="text-sm text-white/70 leading-relaxed border-t border-white/10 pt-4 mt-4">{result.desc}</p>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="mx-6 mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <p className="text-red-600 dark:text-red-400 text-sm font-bold text-center">{error}</p>
                </div>
            )}

            {/* CTA Button */}
            <div className="sticky bottom-0 px-6 pt-6 pb-8 bg-gradient-to-t from-[#F8FBFE] dark:from-slate-900 via-[#F8FBFE]/70 dark:via-slate-900/70 to-transparent">
                <button
                    onClick={calculateIdealWeight}
                    className="w-full py-[18px] bg-gradient-to-r from-[#ff6b6b] to-[#ff8c42] text-white rounded-full font-[Nunito] font-extrabold text-lg shadow-lg shadow-red-400/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-400/40 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Calculate your ideal weight
                </button>
            </div>
        </div>
    );
};

const StepDivider: React.FC<{ step: number }> = ({ step }) => (
    <div className="flex items-center my-6 mx-0">
        <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
        <div className="w-[38px] h-[38px] rounded-full bg-[#2d3a4a] text-white font-[Nunito] font-extrabold text-base flex items-center justify-center mx-3 flex-shrink-0">
            {step}
        </div>
        <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
    </div>
);

export default IdealWeight;
