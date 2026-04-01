import React, { useState } from 'react';
import { ChevronLeft, Save, RefreshCw, Share2, Sparkles, Activity, Gauge, TrendingUp, ShieldCheck, Info } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BMIEntry, BMIStatus, UserProfile, WeightUnit } from '../types';

interface AnalysisProps {
  profile: UserProfile;
}

const Analysis: React.FC<AnalysisProps> = ({ profile }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const entry = location.state?.entry as BMIEntry;
  const [isRefreshing, setIsRefreshing] = useState(false);

  const heightM = profile.height / 100;
  const heightIn = profile.height / 2.54;

  // BMI Range Calculation (18.5 - 25)
  const minIdeal = (18.5 * heightM * heightM).toFixed(1);
  const maxIdeal = (25.0 * heightM * heightM).toFixed(1);
  const ponderalIndex = entry?.weight ? (entry.weight / Math.pow(heightM, 3)).toFixed(1) : '0.0';
  const unit = profile.weightUnit === WeightUnit.KG ? 'kg' : 'lbs';

  if (!entry) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-[#F8FBFE] dark:bg-slate-900 transition-colors">
        <div className="w-24 h-24 bg-gray-100 dark:bg-slate-800 rounded-[32px] flex items-center justify-center text-gray-300 dark:text-gray-600 mb-8 animate-pulse">
          <Activity size={48} />
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">No Diagnostic Data</h2>
        <p className="text-gray-400 dark:text-gray-500 font-bold text-sm mb-12">Return to the dashboard to run a new evolution check.</p>
        <button
          onClick={() => navigate('/')}
          className="w-full max-w-xs bg-slate-900 dark:bg-cyan-500 text-white py-6 rounded-[32px] font-black text-lg uppercase tracking-widest shadow-xl"
        >
          Return Home
        </button>
      </div>
    );
  }

  const getStatusTheme = (status: BMIStatus) => {
    switch (status) {
      case BMIStatus.NORMAL: return { color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', label: 'OPTIMAL STATUS', glow: 'bg-emerald-500/5', pos: '40%' };
      case BMIStatus.UNDERWEIGHT: return { color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: 'BELOW BASELINE', glow: 'bg-amber-500/5', pos: '15%' };
      case BMIStatus.OVERWEIGHT: return { color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: 'ABOVE BASELINE', glow: 'bg-orange-500/5', pos: '65%' };
      case BMIStatus.OBESE: return { color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', label: 'CRITICAL STATUS', glow: 'bg-red-500/5', pos: '85%' };
      default: return { color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20', label: 'INITIALIZING', glow: 'bg-gray-400/5', pos: '50%' };
    }
  };

  const theme = getStatusTheme(entry.status);

  const handleRecalculate = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      navigate('/bmi-calculator');
    }, 400);
  };

  return (
    <div className="pb-32 px-6 pt-12 animate-in fade-in slide-in-from-right-4 duration-700 bg-[#F8FBFE] dark:bg-slate-900 transition-colors relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className={`fixed top-[-10%] left-[-10%] w-[50%] h-[40%] ${theme.glow} blur-[120px] pointer-events-none`}></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[40%] bg-cyan-500/5 blur-[120px] pointer-events-none"></div>

      <header className="mb-10 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-900 dark:text-white active:scale-95 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => navigate('/share', { state: { entry } })}
            className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-[#1AC0E6] active:scale-95 transition-all"
          >
            <Share2 size={20} />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[1px] w-6 bg-cyan-500"></div>
          <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.4em]">Diagnostic Brief</span>
        </div>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-none">Analysis Results</h1>
      </header>

      <main className="relative z-10 space-y-8">
        {/* Score Console */}
        <div className="bg-white dark:bg-slate-800 rounded-[48px] p-10 border border-gray-50 dark:border-slate-700 shadow-2xl shadow-gray-200/20 dark:shadow-none relative overflow-hidden text-center">
          <div className={`absolute inset-0 ${theme.glow} opacity-30`}></div>

          <div className="relative z-10">
            <span className="text-8xl font-black text-gray-900 dark:text-white tracking-tighter block mb-6 drop-shadow-sm">
              {entry.bmi.toFixed(1)}
            </span>

            <div className={`inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border ${theme.bg} ${theme.border} ${theme.color} backdrop-blur-sm transition-all mb-8`}>
              <div className="w-2.5 h-2.5 rounded-full bg-current animate-pulse"></div>
              <span className="text-xs font-black uppercase tracking-widest">{theme.label}</span>
            </div>

            <p className="text-sm font-bold text-gray-400 dark:text-gray-500 leading-relaxed px-4">
              Integrated analysis of biological mass index relative to anatomical height metrics.
            </p>
          </div>
        </div>

        {/* Gauge visualization */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-4 px-1">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Biological Spectrum</h4>
            <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">Scientific Standard</span>
          </div>

          <div className="w-full h-4 bg-gray-100 dark:bg-slate-800 rounded-full relative mb-12">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-red-500 opacity-60"></div>
            {/* Indicator Needle */}
            <div
              className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-out z-20"
              style={{ left: theme.pos }}
            >
              <div className="flex flex-col items-center -mt-8">
                <div className="w-6 h-6 bg-white dark:bg-slate-900 rounded-full border-[4px] border-[#1AC0E6] shadow-xl flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#1AC0E6] rounded-full"></div>
                </div>
                <div className="w-1 h-12 bg-gradient-to-b from-[#1AC0E6] to-transparent"></div>
              </div>
            </div>
          </div>
          <div className="flex justify-between px-1 text-[9px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest">
            <span>Min</span>
            <span>Med</span>
            <span>Max</span>
          </div>
        </div>

        {/* AI Insights Widget */}
        <div className="bg-[#EBFBFE] dark:bg-slate-800/60 rounded-[40px] p-8 border border-transparent dark:border-slate-700 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#1AC0E6]/5 rounded-full blur-2xl"></div>
          <div className="flex gap-6 items-start relative z-10">
            <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-3xl flex items-center justify-center text-[#1AC0E6] shadow-xl shadow-cyan-500/10 flex-shrink-0 group-hover:rotate-12 transition-transform">
              <Sparkles size={28} />
            </div>
            <div className="flex-1">
              <h4 className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.3em] mb-2">Physiological Insight</h4>
              <p className="text-[13px] leading-relaxed text-gray-600 dark:text-gray-400 font-bold">
                Your metrics indicate that you are maintaining a <span className="text-gray-900 dark:text-white">{entry.status === BMIStatus.NORMAL ? 'Scientific Equilibrium' : 'Biological Variance'}</span>.
                {entry.ethnicity === 'Asian' && (
                  <span className="block mt-2 text-amber-600 dark:text-amber-400">
                    * Note: For Asian populations, the WHO recommends lower BMI thresholds (Overweight starts at 23.0).
                  </span>
                )}
                {entry.waistCircumference && (
                  <span className="block mt-2 text-cyan-600 dark:text-cyan-400">
                    * Waist-to-Height Ratio: {(entry.waistCircumference / profile.height).toFixed(2)} — Used to assess centralized adiposity and cardiovascular risk.
                  </span>
                )}
                For your profile of {profile.height}cm, maintaining a weight range of {minIdeal}-{maxIdeal}kg is physiologically optimal for long-term health integrity.
              </p>

              {/* Actionable Guidance */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                <h5 className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-2">Action Steps</h5>
                <ul className="text-[12px] text-gray-600 dark:text-gray-400 space-y-1">
                  {entry.status === BMIStatus.UNDERWEIGHT && (
                    <>
                      <li>• Increase caloric intake with nutrient-dense foods</li>
                      <li>• Focus on strength training to build lean muscle</li>
                      <li>• Consult a nutritionist for healthy weight gain plan</li>
                    </>
                  )}
                  {entry.status === BMIStatus.NORMAL && (
                    <>
                      <li>• Maintain current healthy habits</li>
                      <li>• Continue regular physical activity</li>
                      <li>• Monitor weight trends periodically</li>
                    </>
                  )}
                  {entry.status === BMIStatus.OVERWEIGHT && (
                    <>
                      <li>• Aim for gradual weight loss (0.5-1kg per week)</li>
                      <li>• Combine calorie reduction with regular exercise</li>
                      <li>• Focus on portion control and whole foods</li>
                    </>
                  )}
                  {entry.status === BMIStatus.OBESE && (
                    <>
                      <li>• Seek professional medical guidance</li>
                      <li>• Focus on sustainable lifestyle changes</li>
                      <li>• Consider structured weight management program</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Footnote Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-50 dark:border-slate-700 shadow-sm">
            <TrendingUp size={18} className="text-indigo-400 mb-4" />
            <h5 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Ponderal Index</h5>
            <p className="text-lg font-black text-gray-900 dark:text-white">{ponderalIndex} <span className="text-[10px] text-gray-300">kg/m³</span></p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-50 dark:border-slate-700 shadow-sm">
            <ShieldCheck size={18} className={`mb-4 ${entry.status === BMIStatus.NORMAL ? 'text-emerald-400' : entry.status === BMIStatus.UNDERWEIGHT ? 'text-amber-400' : entry.status === BMIStatus.OVERWEIGHT ? 'text-orange-400' : 'text-red-400'}`} />
            <h5 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Health Status</h5>
            <p className={`text-lg font-black ${entry.status === BMIStatus.NORMAL ? 'text-emerald-500' :
                entry.status === BMIStatus.UNDERWEIGHT ? 'text-amber-500' :
                  entry.status === BMIStatus.OVERWEIGHT ? 'text-orange-500' : 'text-red-500'
              }`}>
              {entry.status === BMIStatus.NORMAL ? 'Optimal' :
                entry.status === BMIStatus.UNDERWEIGHT ? 'Underweight' :
                  entry.status === BMIStatus.OVERWEIGHT ? 'Overweight' : 'Attention Needed'}
            </p>
          </div>
        </div>

        {/* Action Suite */}
        <div className="space-y-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-slate-900 dark:bg-[#1AC0E6] text-white py-6 rounded-[32px] font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-2xl shadow-cyan-500/10"
          >
            <Save size={20} />
            Synch Result
          </button>
          <button
            onClick={handleRecalculate}
            disabled={isRefreshing}
            className="w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-100 dark:border-slate-700 py-6 rounded-[32px] font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
          >
            {isRefreshing ? (
              <RefreshCw size={20} className="animate-spin" />
            ) : (
              <>
                <RefreshCw size={20} />
                Recalculate
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 pt-4">
          <Info size={14} className="text-gray-300 dark:text-gray-600" />
          <span className="text-[9px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest">Medical Disclaimer: Diagnostic only</span>
        </div>
      </main>

      {/* Scientific Watermark */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 opacity-[0.03] pointer-events-none dark:opacity-10">
        <Gauge size={160} />
      </div>
    </div>
  );
};

export default Analysis;
