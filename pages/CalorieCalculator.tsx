import React, { useState } from 'react';
import { ChevronLeft, User, UserRound, Armchair, Briefcase, PersonStanding, Footprints, Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WeightUnit, UserProfile } from '../types';

interface CalorieCalculatorProps {
    unitSystem: WeightUnit;
    profile: UserProfile;
    onUpdateProfile: (profile: UserProfile) => void;
    isPremium: boolean;
}

const activityOptions = [
    { id: 'sedentary', icon: Armchair, label: 'Sedentary', desc: 'Little or no exercise\n(e.g. desk worker)', multiplier: 1.2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'lightly', icon: Briefcase, label: 'Lightly active', desc: 'Mostly sitting\n(e.g. office worker)', multiplier: 1.375, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { id: 'moderate', icon: PersonStanding, label: 'Moderately active', desc: 'Mostly standing\n(e.g. teacher, cashier)', multiplier: 1.465, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { id: 'active', icon: Footprints, label: 'Active', desc: 'Mostly walking\n(e.g. sales, server)', multiplier: 1.55, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'very', icon: Dumbbell, label: 'Very Active', desc: 'Physically demanding job\n(e.g. builder)', multiplier: 1.725, color: 'text-red-500', bg: 'bg-red-500/10' },
];

const CalorieCalculator: React.FC<CalorieCalculatorProps> = ({ unitSystem, profile, onUpdateProfile, isPremium }) => {
    const navigate = useNavigate();
    const [gender, setGender] = useState<'male' | 'female'>(profile.gender as 'male' | 'female' || 'male');
    const [age, setAge] = useState(profile.age?.toString() || '21');
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ftin'>('cm');
    const [cmVal, setCmVal] = useState(profile.height?.toString() || '170');
    const [feetVal, setFeetVal] = useState('5');
    const [inchVal, setInchVal] = useState('7');
    const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>(unitSystem === WeightUnit.LBS ? 'lb' : 'kg');
    const [weightVal, setWeightVal] = useState(profile.startingWeight?.toString() || '70');
    const [activity, setActivity] = useState<string | null>(null);
    const [specialPopulation, setSpecialPopulation] = useState<'none' | 'pregnant' | 'lactating' | 'athlete' | 'elderly'>('none');
    const [result, setResult] = useState<{ calories: number; carbs: number; protein: number; fat: number } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const calculateCalories = () => {
        setError(null);
        
        // Validation: Activity must be selected
        if (!activity) {
            setError('Please select your activity level');
            return;
        }
        
        // Height in cm
        let heightCm: number;
        if (heightUnit === 'ftin') {
            const ft = parseFloat(feetVal) || 0;
            const inch = parseFloat(inchVal) || 0;
            heightCm = (ft * 12 + inch) * 2.54;
        } else {
            heightCm = parseFloat(cmVal) || 0;
        }

        // Weight in kg
        const wVal = parseFloat(weightVal) || 0;
        const weightKg = weightUnit === 'lb' ? wVal * 0.453592 : wVal;

        const ageVal = parseFloat(age) || 0;

        // Validation
        if (!heightCm || heightCm <= 0) {
            setError('Please enter a valid height');
            return;
        }
        if (!weightKg || weightKg <= 0) {
            setError('Please enter a valid weight');
            return;
        }
        if (!ageVal || ageVal <= 0) {
            setError('Please enter a valid age');
            return;
        }
        if (heightCm < 50 || heightCm > 300) {
            setError('Height must be between 50cm and 300cm');
            return;
        }
        if (weightKg < 2 || weightKg > 500) {
            setError('Weight must be between 2kg and 500kg');
            return;
        }
        if (ageVal < 1 || ageVal > 120) {
            setError('Age must be between 1 and 120 years');
            return;
        }

        // Mifflin-St Jeor BMR
        let bmr: number;
        if (gender === 'male') {
            bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageVal + 5;
        } else {
            bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageVal - 161;
        }

        // Adjust BMR for special populations
        let adjustedBmr = bmr;
        if (specialPopulation === 'pregnant') {
            // Pregnancy increases caloric needs
            if (ageVal >= 18 && ageVal <= 30) {
                adjustedBmr += 300; // Second trimester
            } else {
                adjustedBmr += 450; // Third trimester
            }
        } else if (specialPopulation === 'lactating') {
            // Lactation increases caloric needs
            adjustedBmr += 500;
        } else if (specialPopulation === 'athlete') {
            // Athletes may need 10-20% more calories
            adjustedBmr *= 1.15;
        } else if (specialPopulation === 'elderly') {
            // Elderly may need fewer calories due to lower metabolic rate
            adjustedBmr *= 0.9;
        }

        const multiplier = activity
            ? activityOptions.find(a => a.id === activity)?.multiplier || 1.375
            : 1.375;
        const tdee = Math.round(adjustedBmr * multiplier);

        // Adjust macros based on special population
        let carbRatio = 0.50, proteinRatio = 0.25, fatRatio = 0.25;
        
        if (specialPopulation === 'pregnant' || specialPopulation === 'lactating') {
            // Pregnant/lactating women need more protein
            proteinRatio = 0.30;
            carbRatio = 0.45;
            fatRatio = 0.25;
        } else if (specialPopulation === 'athlete') {
            // Athletes may need more carbs for energy
            carbRatio = 0.60;
            proteinRatio = 0.20;
            fatRatio = 0.20;
        }

        // Macros
        const carbs = Math.round((tdee * carbRatio) / 4);
        const protein = Math.round((tdee * proteinRatio) / 4);
        const fat = Math.round((tdee * fatRatio) / 9);

        setResult({ calories: tdee, carbs, protein, fat });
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
                    Daily Calorie<br />Intake Calculator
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
                    <button onClick={() => setGender('male')} className={`flex-1 max-w-[148px] rounded-[20px] p-5 pt-5 pb-4 text-center transition-all border-[2.5px] ${gender === 'male' ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8]' : 'bg-gray-100 dark:bg-slate-800 border-transparent'}`}>
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all ${gender === 'male' ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`}>
                            <User size={36} strokeWidth={2} />
                        </div>
                        <span className="font-[Nunito] font-bold text-base text-gray-900 dark:text-white">Male</span>
                    </button>
                    <button onClick={() => setGender('female')} className={`flex-1 max-w-[148px] rounded-[20px] p-5 pt-5 pb-4 text-center transition-all border-[2.5px] ${gender === 'female' ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8]' : 'bg-gray-100 dark:bg-slate-800 border-transparent'}`}>
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all ${gender === 'female' ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`}>
                            <UserRound size={36} strokeWidth={2} />
                        </div>
                        <span className="font-[Nunito] font-bold text-base text-gray-900 dark:text-white">Female</span>
                    </button>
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

            {/* Step 4: Weight */}
            <StepDivider step={4} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">How much do you weigh?</p>
                <div className="flex justify-center mb-5">
                    <div className="inline-flex bg-gray-100 dark:bg-slate-800 rounded-full p-1 gap-0.5">
                        <button onClick={() => setWeightUnit('kg')} className={`px-5 py-2 rounded-full font-[Nunito] font-bold text-[15px] transition-all ${weightUnit === 'kg' ? 'bg-[#29b6e8] text-white shadow-md shadow-cyan-500/30' : 'text-gray-400'}`}>kg</button>
                        <button onClick={() => setWeightUnit('lb')} className={`px-5 py-2 rounded-full font-[Nunito] font-bold text-[15px] transition-all ${weightUnit === 'lb' ? 'bg-[#29b6e8] text-white shadow-md shadow-cyan-500/30' : 'text-gray-400'}`}>lb</button>
                    </div>
                </div>
                <div className="flex items-baseline justify-center gap-2.5">
                    <input type="number" value={weightVal} onChange={e => setWeightVal(e.target.value)} min={1}
                        className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[110px] text-center bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        style={{ borderBottom: '2.5px solid #29b6e8' }}
                    />
                    <span className="font-[Nunito] font-bold text-lg text-gray-400 dark:text-gray-500 mb-2">{weightUnit === 'kg' ? 'kg' : 'lbs'}</span>
                </div>
            </div>

            {/* Step 5: Activity */}
            <StepDivider step={5} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">How active are you on a daily basis?</p>
            </div>

            <div className="flex flex-col gap-3 px-6">
                {activityOptions.map((opt) => {
                    const IconComponent = opt.icon;
                    const isSelected = activity === opt.id;
                    return (
                        <button
                            key={opt.id}
                            onClick={() => setActivity(opt.id)}
                            className={`w-full p-5 rounded-[24px] text-left transition-all border-[2.5px] flex items-center gap-5 ${
                                isSelected 
                                    ? `${opt.bg} dark:bg-opacity-20 border-current ${opt.color}` 
                                    : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                            }`}
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
                                isSelected ? 'bg-white dark:bg-slate-900 shadow-lg' : 'bg-white dark:bg-slate-700'
                            }`}>
                                <IconComponent size={28} className={isSelected ? opt.color : 'text-gray-400 dark:text-gray-500'} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`font-[Nunito] font-extrabold text-base mb-1 ${isSelected ? opt.color : 'text-gray-900 dark:text-white'}`}>
                                    {opt.label}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed whitespace-pre-line">{opt.desc}</p>
                            </div>
                            {isSelected && (
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${opt.color} bg-current`}>
                                    <div className="w-2 h-2 bg-white rounded-full" />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Step 6: Special Population */}
            <StepDivider step={6} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">Do any of these apply to you?</p>
            </div>

            <div className="flex flex-col gap-3 px-6 mb-6">
                <button
                    onClick={() => setSpecialPopulation('none')}
                    className={`w-full p-4 rounded-[20px] text-left transition-all border-[2px] ${
                        specialPopulation === 'none' 
                            ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8] text-[#29b6e8]' 
                            : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                >
                    <p className="font-[Nunito] font-bold text-base">None of these</p>
                </button>
                <button
                    onClick={() => setSpecialPopulation('pregnant')}
                    className={`w-full p-4 rounded-[20px] text-left transition-all border-[2px] ${
                        specialPopulation === 'pregnant' 
                            ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8] text-[#29b6e8]' 
                            : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                >
                    <p className="font-[Nunito] font-bold text-base">Pregnant</p>
                </button>
                <button
                    onClick={() => setSpecialPopulation('lactating')}
                    className={`w-full p-4 rounded-[20px] text-left transition-all border-[2px] ${
                        specialPopulation === 'lactating' 
                            ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8] text-[#29b6e8]' 
                            : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                >
                    <p className="font-[Nunito] font-bold text-base">Lactating</p>
                </button>
                <button
                    onClick={() => setSpecialPopulation('athlete')}
                    className={`w-full p-4 rounded-[20px] text-left transition-all border-[2px] ${
                        specialPopulation === 'athlete' 
                            ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8] text-[#29b6e8]' 
                            : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                >
                    <p className="font-[Nunito] font-bold text-base">Athlete/Sports</p>
                </button>
                <button
                    onClick={() => setSpecialPopulation('elderly')}
                    className={`w-full p-4 rounded-[20px] text-left transition-all border-[2px] ${
                        specialPopulation === 'elderly' 
                            ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8] text-[#29b6e8]' 
                            : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                >
                    <p className="font-[Nunito] font-bold text-base">65+ years old</p>
                </button>
            </div>

            {/* Result Card */}
            {result && (
                <div className="mx-6 mt-6 bg-gradient-to-br from-[#1e293b] to-[#0f172a] dark:from-[#2d3a4a] dark:to-[#1a2535] rounded-3xl p-7 text-center text-white animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-2xl shadow-slate-900/30">
                    <p className="text-[13px] font-semibold tracking-[1.5px] uppercase text-[#29b6e8] mb-2">Your Daily Calories</p>
                    <p className="font-[Nunito] font-black text-[64px] leading-none mb-1">{result.calories.toLocaleString()}</p>
                    <p className="text-base text-white/50 mb-5">kcal / day</p>
                    
                    {specialPopulation !== 'none' && (
                        <div className="bg-white/10 rounded-xl p-3 mb-4">
                            <p className="text-xs text-white/70 italic">* Calculated with adjustments for {specialPopulation === 'pregnant' ? 'pregnancy' : 
                            specialPopulation === 'lactating' ? 'lactation' : 
                            specialPopulation === 'athlete' ? 'athletic activity' : 
                            'elderly considerations'}</p>
                        </div>
                    )}
                    
                    <div className="flex justify-around border-t border-white/10 pt-5 gap-2">
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-[#29b6e8]" />
                            <span className="font-[Nunito] font-extrabold text-[22px]">{result.carbs}</span>
                            <span className="text-xs text-white/40 tracking-wide">Carbs (g)</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-[#ff8c42]" />
                            <span className="font-[Nunito] font-extrabold text-[22px]">{result.protein}</span>
                            <span className="text-xs text-white/40 tracking-wide">Protein (g)</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-[#ff6b6b]" />
                            <span className="font-[Nunito] font-extrabold text-[22px]">{result.fat}</span>
                            <span className="text-xs text-white/40 tracking-wide">Fat (g)</span>
                        </div>
                    </div>
                    
                    {/* Actionable Guidance */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <h4 className="text-sm font-bold text-white mb-2">Dietary Recommendations:</h4>
                        <ul className="text-xs text-white/80 space-y-1">
                            <li>• Carbs: {result.carbs}g - Focus on complex carbs (whole grains, fruits, vegetables)</li>
                            <li>• Protein: {result.protein}g - Include lean sources (fish, poultry, legumes)</li>
                            <li>• Fat: {result.fat}g - Emphasize healthy fats (nuts, seeds, olive oil)</li>
                            {specialPopulation !== 'none' && (
                                <li>• Special consideration: {specialPopulation === 'pregnant' ? 'Increased nutrients for fetal development' : 
                                 specialPopulation === 'lactating' ? 'Additional calories for milk production' : 
                                 specialPopulation === 'athlete' ? 'Higher protein for muscle recovery' : 
                                 'Adjustments for age-related metabolic changes'}</li>
                            )}
                        </ul>
                    </div>

                    <div className="mt-4 text-xs text-white/50 italic">
                        These are estimates. Consult a registered dietitian for personalized advice.
                    </div>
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
                    onClick={calculateCalories}
                    disabled={!activity}
                    className="w-full py-[18px] bg-gradient-to-r from-[#ff6b6b] to-[#ff8c42] text-white rounded-full font-[Nunito] font-extrabold text-lg shadow-lg shadow-red-400/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-400/40 active:translate-y-0 transition-all leading-snug disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Calculate your needed<br />calorie intake
                </button>
            </div>
        </div>
    );
};

const StepDivider: React.FC<{ step: number }> = ({ step }) => (
    <div className="flex items-center my-6 mx-0">
        <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
        <div className="w-[38px] h-[38px] rounded-full bg-[#1AC0E6] dark:bg-[#2d3a4a] text-white font-[Nunito] font-extrabold text-base flex items-center justify-center mx-3 flex-shrink-0 shadow-md shadow-cyan-500/20">
            {step}
        </div>
        <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
    </div>
);

export default CalorieCalculator;
