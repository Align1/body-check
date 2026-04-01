import React, { useState } from 'react';
import { ChevronLeft, User, UserRound, Share2, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WeightUnit, BMIEntry, BMIStatus } from '../types';

interface BMICalculatorProps {
    onAddEntry: (weight: number, unit: WeightUnit, ethnicity?: string, waistCircumference?: number) => Promise<BMIEntry>;
    unitSystem: WeightUnit;
    isPremium: boolean;
    entryCount: number;
}

const BMICalculator: React.FC<BMICalculatorProps> = ({ onAddEntry, unitSystem, isPremium, entryCount }) => {
    const navigate = useNavigate();
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const [age, setAge] = useState('21');
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ftin'>('cm');
    const [cmVal, setCmVal] = useState('170');
    const [feetVal, setFeetVal] = useState('5');
    const [inchVal, setInchVal] = useState('7');
    const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>(unitSystem === WeightUnit.LBS ? 'lb' : 'kg');
    const [weightVal, setWeightVal] = useState('70');
    const [ethnicity, setEthnicity] = useState<'Caucasian' | 'African' | 'Asian' | 'Hispanic' | 'Other'>('Caucasian');
    const [waistVal, setWaistVal] = useState('');
    const [result, setResult] = useState<{
        bmi: string;
        category: string;
        barPct: number;
        status: BMIStatus;
        ponderalIndex?: string;
        ageAdjustedBmi?: string;
        whtr?: string;
        whtrStatus?: string;
    } | null>(null);
    const [savedEntry, setSavedEntry] = useState<BMIEntry | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const resultRef = React.useRef<HTMLDivElement>(null);

    const calculateBMI = async () => {
        setError(null);

        let heightM: number;
        if (heightUnit === 'ftin') {
            const ft = parseFloat(feetVal) || 0;
            const inch = parseFloat(inchVal) || 0;
            heightM = (ft * 12 + inch) * 0.0254;
        } else {
            heightM = (parseFloat(cmVal) || 0) / 100;
        }

        const wVal = parseFloat(weightVal) || 0;
        const weightKg = weightUnit === 'lb' ? wVal * 0.453592 : wVal;

        // Validation
        if (!heightM || heightM <= 0) {
            setError('Please enter a valid height');
            return;
        }
        if (!weightKg || weightKg <= 0) {
            setError('Please enter a valid weight');
            return;
        }
        if (heightM < 0.5 || heightM > 3) {
            setError('Height must be between 50cm and 300cm');
            return;
        }
        if (weightKg < 2 || weightKg > 500) {
            setError('Weight must be between 2kg and 500kg');
            return;
        }

        const bmi = weightKg / (heightM * heightM);
        const bmiRounded = bmi.toFixed(1);

        // Waist to Height Ratio
        const waistCm = parseFloat(waistVal);
        let whtr: number | undefined;
        let whtrStatus: string | undefined;
        if (waistCm && waistCm > 0) {
            whtr = waistCm / (heightM * 100);
            if (whtr < 0.43) whtrStatus = 'Slim';
            else if (whtr <= 0.52) whtrStatus = 'Healthy';
            else if (whtr <= 0.57) whtrStatus = 'Overweight';
            else whtrStatus = 'Highly Overweight';
        }

        // Calculate additional metrics
        const ponderalIndex = weightKg / Math.pow(heightM, 3);
        const ageNum = parseInt(age);
        const bmiAgeAdjusted = gender === 'male'
            ? bmi - (ageNum >= 20 && ageNum <= 29 ? 0.5 : ageNum >= 30 && ageNum <= 39 ? 0.8 : ageNum >= 40 && ageNum <= 49 ? 1.2 : 1.5)
            : bmi - (ageNum >= 20 && ageNum <= 29 ? 0.3 : ageNum >= 30 && ageNum <= 39 ? 0.6 : ageNum >= 40 && ageNum <= 49 ? 1.0 : 1.3);

        let category: string, barPct: number, status: BMIStatus;

        // Asian-specific BMI thresholds (WHO recommendation)
        if (ethnicity === 'Asian') {
            if (bmi < 18.5) { category = 'Underweight'; barPct = 15; status = BMIStatus.UNDERWEIGHT; }
            else if (bmi < 23) { category = 'Normal weight'; barPct = 40; status = BMIStatus.NORMAL; }
            else if (bmi < 27.5) { category = 'Overweight'; barPct = 65; status = BMIStatus.OVERWEIGHT; }
            else { category = 'Obese'; barPct = 90; status = BMIStatus.OBESE; }
        } else {
            if (bmi < 18.5) { category = 'Underweight'; barPct = 15; status = BMIStatus.UNDERWEIGHT; }
            else if (bmi < 25) { category = 'Normal weight'; barPct = 40; status = BMIStatus.NORMAL; }
            else if (bmi < 30) { category = 'Overweight'; barPct = 65; status = BMIStatus.OVERWEIGHT; }
            else { category = 'Obese'; barPct = 90; status = BMIStatus.OBESE; }
        }

        setResult({
            bmi: bmiRounded,
            category,
            barPct,
            status,
            ponderalIndex: ponderalIndex.toFixed(1),
            ageAdjustedBmi: bmiAgeAdjusted.toFixed(1),
            whtr: whtr?.toFixed(2),
            whtrStatus
        });

        // Scroll to result after a short delay
        setTimeout(() => {
            resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);

        // Also save entry
        setIsSubmitting(true);
        try {
            const entry = await onAddEntry(weightKg, WeightUnit.KG, ethnicity, waistCm || undefined);
            setSavedEntry(entry);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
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
                    Body Mass Index<br />(BMI) Calculator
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
                    <button onClick={() => setGender('male')} className={`flex-1 max-w-[140px] rounded-[20px] p-5 pt-5 pb-4 text-center transition-all border-[2.5px] ${gender === 'male' ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8]' : 'bg-gray-100 dark:bg-slate-800 border-transparent'}`}>
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all ${gender === 'male' ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`}>
                            <User size={32} strokeWidth={2} />
                        </div>
                        <span className="font-[Nunito] font-bold text-base text-gray-900 dark:text-white">Male</span>
                    </button>
                    <button onClick={() => setGender('female')} className={`flex-1 max-w-[140px] rounded-[20px] p-5 pt-5 pb-4 text-center transition-all border-[2.5px] ${gender === 'female' ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8]' : 'bg-gray-100 dark:bg-slate-800 border-transparent'}`}>
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all ${gender === 'female' ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`}>
                            <UserRound size={32} strokeWidth={2} />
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
                        className="font-[Nunito] font-black text-[52px] text-gray-300 dark:text-gray-600 focus:text-gray-900 dark:focus:text-white w-[100px] text-center border-none border-b-[2.5px] border-b-[#29b6e8] bg-transparent outline-none pb-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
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

            {/* Step 5: Ethnicity & Waist (Medical Accuracy) */}
            <StepDivider step={5} />
            <div className="px-6 mb-2">
                <p className="font-[Nunito] font-extrabold text-[22px] text-gray-900 dark:text-white text-center mb-5">Ethnicity & Measurements</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                    {(['Caucasian', 'African', 'Asian', 'Hispanic', 'Other'] as const).map((ext) => (
                        <button
                            key={ext}
                            onClick={() => setEthnicity(ext)}
                            className={`py-2 px-3 rounded-xl border-2 font-bold text-sm transition-all ${ethnicity === ext ? 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-500 text-cyan-600' : 'bg-gray-50 dark:bg-slate-800 border-transparent text-gray-500'}`}
                        >
                            {ext}
                        </button>
                    ))}
                </div>

                <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-gray-100 dark:border-slate-700">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 text-center">Waist Circumference (Optional but Recommended)</p>
                    <div className="flex items-baseline justify-center gap-2">
                        <input
                            type="number"
                            placeholder="---"
                            value={waistVal}
                            onChange={e => setWaistVal(e.target.value)}
                            className="font-[Nunito] font-black text-3xl text-gray-900 dark:text-white w-[100px] text-center bg-transparent outline-none border-b-2 border-gray-100 dark:border-slate-700"
                        />
                        <span className="font-bold text-gray-400">cm</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-3 text-center leading-relaxed">
                        Measured at the level of the umbilicus (belly button). Used for Waist-to-Height Ratio, a key cardiovascular risk indicator.
                    </p>
                </div>
            </div>

            {/* Result Card */}
            {result && (
                <div ref={resultRef} className="mx-6 mt-6 bg-gradient-to-br from-[#1e293b] to-[#0f172a] dark:from-[#2d3a4a] dark:to-[#1a2535] rounded-3xl p-7 text-center text-white animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-2xl shadow-slate-900/30">
                    <p className="text-[13px] font-semibold tracking-[1.5px] uppercase text-[#29b6e8] mb-2">Your BMI</p>
                    <p className="font-[Nunito] font-black text-[64px] leading-none mb-1.5">{result.bmi}</p>
                    <p className="font-[Nunito] font-bold text-xl mb-5">{result.category}</p>

                    {/* Enhanced BMI Scale Indicator */}
                    <div className="relative mb-6">
                        {/* Scale Background */}
                        <div className="h-4 bg-white/10 rounded-full overflow-hidden relative">
                            {/* Color-coded zones */}
                            <div className="absolute inset-0 flex">
                                <div className="h-full bg-amber-400 w-[18.5%]" title="Underweight" />
                                <div className="h-full bg-emerald-400 w-[26.5%]" title="Normal" />
                                <div className="h-full bg-orange-400 w-[20%]" title="Overweight" />
                                <div className="h-full bg-red-400 w-[35%]" title="Obese" />
                            </div>
                            {/* Position Indicator */}
                            <div
                                className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-4 border-[#1AC0E6] shadow-lg transition-all duration-1000 ease-out z-10"
                                style={{ left: `calc(${Math.min(Math.max(parseFloat(result.bmi) / 40 * 100, 0), 100)}% - 12px)` }}
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[10px] font-black px-2 py-1 rounded-full whitespace-nowrap">
                                    {result.bmi}
                                </div>
                            </div>
                        </div>
                        {/* Scale Labels */}
                        <div className="flex justify-between text-[10px] text-white/50 mt-2 font-bold">
                            <span>15</span>
                            <span className="text-amber-400">18.5</span>
                            <span className="text-emerald-400">25</span>
                            <span className="text-orange-400">30</span>
                            <span>40+</span>
                        </div>
                    </div>

                    {/* Additional Metrics */}
                    <div className="grid grid-cols-2 gap-3 mb-4 text-left">
                        <div className="bg-white/5 rounded-xl p-3">
                            <p className="text-xs text-white/60 mb-1">Ponderal Index</p>
                            <p className="font-bold text-lg">{result.ponderalIndex || 'N/A'}</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                            <p className="text-xs text-white/60 mb-1">WHtR (Waist/Height)</p>
                            <p className="font-bold text-lg">{result.whtr || 'N/A'}</p>
                            {result.whtrStatus && <p className="text-[10px] text-[#29b6e8] font-bold">{result.whtrStatus}</p>}
                        </div>
                    </div>

                    <div className="bg-white/5 rounded-xl p-3 mb-4 text-left">
                        <p className="text-xs text-white/60 mb-1">Age-adjusted BMI Profile</p>
                        <p className="font-bold text-lg">{result.ageAdjustedBmi || 'N/A'}</p>
                        <p className="text-[10px] text-white/40 italic mt-1">Adjusted for metabolic slowdown with age.</p>
                    </div>

                    {/* BMI Categories Legend */}
                    <div className="grid grid-cols-2 gap-2 text-left">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-amber-400" />
                            <span className="text-[10px] text-white/60">Underweight (&lt;18.5)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-[10px] text-white/60">Normal (18.5-24.9)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-orange-400" />
                            <span className="text-[10px] text-white/60">Overweight (25-29.9)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-400" />
                            <span className="text-[10px] text-white/60">Obese (30+)</span>
                        </div>
                    </div>

                    {/* Actionable Guidance */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <h4 className="text-sm font-bold text-white mb-2">Action Steps:</h4>
                        <ul className="text-xs text-white/80 space-y-1">
                            {result.status === 'Underweight' && (
                                <>
                                    <li>• Increase caloric intake with nutrient-dense foods</li>
                                    <li>• Focus on strength training to build lean muscle</li>
                                    <li>• Consult a nutritionist for healthy weight gain plan</li>
                                </>
                            )}
                            {result.status === 'Normal Weight' && (
                                <>
                                    <li>• Maintain current healthy habits</li>
                                    <li>• Continue regular physical activity</li>
                                    <li>• Monitor weight trends periodically</li>
                                </>
                            )}
                            {result.status === 'Overweight' && (
                                <>
                                    <li>• Aim for gradual weight loss (0.5-1kg per week)</li>
                                    <li>• Combine calorie reduction with regular exercise</li>
                                    <li>• Focus on portion control and whole foods</li>
                                </>
                            )}
                            {result.status === 'Obese' && (
                                <>
                                    <li>• Seek professional medical guidance</li>
                                    <li>• Focus on sustainable lifestyle changes</li>
                                    <li>• Consider structured weight management program</li>
                                </>
                            )}
                        </ul>
                    </div>

                    {/* Disclaimers */}
                    <div className="mt-4 p-3 bg-red-400/10 rounded-xl border border-red-400/20 text-[10px] text-red-200 leading-relaxed text-left">
                        <p className="font-black mb-1 uppercase tracking-widest text-[9px]">⚠️ Medical Disclaimer</p>
                        BMI is a screening tool, not diagnostic. It does not account for muscle mass vs fat. Asian populations have lower risk thresholds (Overweight @ 23). Consult healthcare professionals for complete assessment.
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-2 gap-3">
                        <button
                            onClick={() => navigate('/analysis', { state: { entry: savedEntry } })}
                            className="flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 rounded-2xl font-bold text-sm text-white transition-all active:scale-95"
                        >
                            <Activity size={16} />
                            Full Analysis
                        </button>
                        <button
                            onClick={() => navigate('/body-composition')}
                            className="flex items-center justify-center gap-2 py-3 bg-[#1AC0E6]/20 hover:bg-[#1AC0E6]/30 rounded-2xl font-bold text-sm text-[#1AC0E6] transition-all active:scale-95"
                        >
                            <Activity size={16} />
                            Body Comp
                        </button>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="mx-6 mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <p className="text-red-600 dark:text-red-400 text-sm font-bold text-center">{error}</p>
                </div>
            )}

            {/* Weekly limit banner */}
            {!isPremium && entryCount >= 3 && (
                <div className="mx-6 mb-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <p className="text-amber-700 dark:text-amber-400 text-sm font-black text-center mb-1">Weekly limit reached (3/3)</p>
                    <p className="text-amber-600/70 dark:text-amber-500/70 text-[11px] font-bold text-center">Your free plan allows 3 logs per 7 days. Upgrade to Pro for unlimited logging.</p>
                </div>
            )}

            {/* CTA Button */}
            <div className="sticky bottom-0 px-6 pt-6 pb-8 bg-gradient-to-t from-[#F8FBFE] dark:from-slate-900 via-[#F8FBFE]/70 dark:via-slate-900/70 to-transparent">
                <button
                    onClick={calculateBMI}
                    disabled={isSubmitting || (!isPremium && entryCount >= 3)}
                    className="w-full py-[18px] bg-gradient-to-r from-[#ff6b6b] to-[#ff8c42] text-white rounded-full font-[Nunito] font-extrabold text-lg shadow-lg shadow-red-400/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-400/40 active:translate-y-0 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Calculating...' : (!isPremium && entryCount >= 3) ? 'Upgrade to Pro for More' : 'Calculate your BMI'}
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

export default BMICalculator;
