import React, { useRef, useMemo } from 'react';
import { ChevronLeft, Trash2, Calendar, Scale, Activity, TrendingUp, Download, Share2, Info, Gauge } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BMIEntry, BMIStatus } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { toPng } from 'html-to-image';

interface TrendsProps {
  entries: BMIEntry[];
  onDeleteEntry: (id: string) => void;
  isPremium: boolean;
}

const Trends: React.FC<TrendsProps> = ({ entries, onDeleteEntry, isPremium }) => {
  const navigate = useNavigate();
  const chartRef = useRef<HTMLDivElement>(null);

  const chartData = useMemo(() => {
    return [...entries].reverse().map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      bmi: parseFloat(entry.bmi.toFixed(1)),
      weight: entry.weight
    }));
  }, [entries]);

  const getStatusColor = (status: BMIStatus) => {
    switch (status) {
      case BMIStatus.NORMAL: return 'text-emerald-500';
      case BMIStatus.UNDERWEIGHT: return 'text-yellow-500';
      case BMIStatus.OVERWEIGHT: return 'text-orange-500';
      case BMIStatus.OBESE: return 'text-red-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen pb-32 px-6 pt-12 bg-[#F8FBFE] dark:bg-slate-900 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-700 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[40%] bg-blue-500/5 blur-[120px] pointer-events-none"></div>

      <header className="mb-10 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-900 dark:text-white active:scale-95 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button 
              onClick={async () => {
                if (chartRef.current) {
                  try {
                    const dataUrl = await toPng(chartRef.current, { quality: 0.95, backgroundColor: '#ffffff' });
                    const link = document.createElement('a');
                    link.download = `bodycheck-trends-${new Date().toISOString().split('T')[0]}.png`;
                    link.href = dataUrl;
                    link.click();
                  } catch (err) {
                    console.error('Failed to download chart:', err);
                    alert('Failed to download chart. Please try again.');
                  }
                }
              }}
              className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-400 hover:text-cyan-500 transition-all active:scale-95"
              title="Download Chart"
            >
              <Download size={20} />
            </button>
            <button onClick={() => navigate('/share')} className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-400 hover:text-cyan-500 transition-all">
              <Share2 size={20} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[1px] w-6 bg-cyan-500"></div>
          <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.4em]">Temporal Analysis</span>
        </div>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-none">Insight Hub</h1>
      </header>

      <main className="relative z-10 space-y-8">
        {/* Visual Analytics Card */}
        <div ref={chartRef} className="bg-white dark:bg-slate-800 rounded-[48px] p-8 border border-gray-50 dark:border-slate-700 shadow-2xl shadow-gray-200/20 dark:shadow-none relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">Evolution Curve</h3>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">BMI Trajectory</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-50 dark:bg-cyan-900/20 rounded-full">
              <TrendingUp size={14} className="text-[#1AC0E6]" />
              <span className="text-[10px] font-black text-[#1AC0E6] uppercase tracking-widest">Live Data</span>
            </div>
          </div>

          <div className="h-64 w-full min-h-[256px]">
            {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBmi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1AC0E6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#1AC0E6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#94A3B8' }}
                  dy={10}
                />
                <YAxis
                  hide
                  domain={['dataMin - 1', 'dataMax + 1']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    borderRadius: '16px',
                    border: 'none',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: '900',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: '#1AC0E6' }}
                />
                <Area
                  type="monotone"
                  dataKey="bmi"
                  stroke="#1AC0E6"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorBmi)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <p className="text-sm font-bold">No data available</p>
              </div>
            )}
          </div>
        </div>

        {/* History List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Diagnostic History</h3>
            <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">{entries.length} Entries</span>
          </div>

          {entries.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 rounded-[32px] p-10 border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center text-gray-300 dark:text-gray-600">
                <Calendar size={32} />
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 dark:text-white mb-1">No entries yet</h4>
                <p className="text-xs font-bold text-gray-400">Log your first BMI measurement to start tracking your progress here.</p>
              </div>
            </div>
          ) : (
          <div className="space-y-4">
            {entries.map((entry, idx) => (
              <div
                key={entry.id}
                className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 transition-all group animate-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-gray-50 dark:bg-slate-900 rounded-2xl flex flex-col items-center justify-center border border-gray-100 dark:border-transparent">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                        {new Date(entry.date).toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                      <span className="text-xl font-black text-gray-900 dark:text-white leading-none mt-0.5">
                        {new Date(entry.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[9px] font-black tracking-[0.2em] uppercase ${getStatusColor(entry.status)}`}>{entry.status.replace('_', ' ')}</span>
                        <div className={`h-1 w-1 rounded-full ${getStatusColor(entry.status).replace('text', 'bg')}`}></div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <h4 className="text-xl font-black text-gray-900 dark:text-white leading-none">{entry.weight}<span className="text-xs text-gray-400 ml-1">{entry.unit}</span></h4>
                        <div className="h-4 w-[1px] bg-gray-100 dark:bg-slate-700"></div>
                        <p className="text-sm font-black text-cyan-500">{entry.bmi.toFixed(1)} BMI</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteEntry(entry.id)}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-all flex-shrink-0"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>

        {/* AI Interpretive Summary */}
        {entries.length > 0 && (
        <div className="bg-[#1a2535] rounded-[40px] p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#1AC0E6]/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-[#1AC0E6]">
                <Activity size={20} />
              </div>
              <h4 className="text-lg font-black tracking-tight">Trend Summary</h4>
            </div>
            <p className="text-white/50 text-[13px] font-bold leading-relaxed">
              {entries.length < 2 ? (
                'Log more entries to see your trend analysis here.'
              ) : (() => {
                const latest = entries[0].bmi;
                const previous = entries[1].bmi;
                const diff = latest - previous;
                if (Math.abs(diff) < 0.2) return (
                  <>Your BMI has been <span className="text-[#1AC0E6]">STABLE</span> between your last two entries. Keep up your current routine.</>
                );
                if (diff < 0) return (
                  <>Your BMI <span className="text-emerald-400">DECREASED</span> by {Math.abs(diff).toFixed(1)} since your last entry. You&apos;re making great progress — keep going!</>
                );
                return (
                  <>Your BMI <span className="text-orange-400">INCREASED</span> by {diff.toFixed(1)} since your last entry. Consider reviewing your diet and activity levels.</>
                );
              })()}
            </p>
            
            {/* Actionable Recommendations */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <h5 className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em] mb-3">Action Steps</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-4">
                  <h6 className="text-[9px] font-black text-emerald-400 uppercase tracking-wider mb-2">Nutrition</h6>
                  <p className="text-[11px] text-white/70">
                    {entries[0].status === BMIStatus.UNDERWEIGHT ? 
                      "Increase caloric density with healthy fats and proteins" :
                    entries[0].status === BMIStatus.NORMAL ? 
                      "Maintain balanced macronutrient distribution" :
                    entries[0].status === BMIStatus.OVERWEIGHT ? 
                      "Reduce processed foods and control portions" :
                    "Focus on whole foods and portion control for sustainable weight management"}
                  </p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4">
                  <h6 className="text-[9px] font-black text-orange-400 uppercase tracking-wider mb-2">Activity</h6>
                  <p className="text-[11px] text-white/70">
                    {entries[0].status === BMIStatus.UNDERWEIGHT ? 
                      "Combine strength training with moderate cardio" :
                    entries[0].status === BMIStatus.NORMAL ? 
                      "Maintain regular exercise routine" :
                    entries[0].status === BMIStatus.OVERWEIGHT ? 
                      "Increase cardiovascular activity gradually" :
                    "Begin with low-impact exercises for safety"}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
            <Gauge size={100} />
          </div>
        </div>
        )}
      </main>
    </div>
  );
};

export default Trends;
