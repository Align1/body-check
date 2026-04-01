import React, { useRef, useState } from 'react';
import { X, Share2, Download, Instagram, Gauge, Activity, FileText, Copy, Sparkles, Check } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BMIEntry } from '../types';
import { toPng } from 'html-to-image';

// Official WhatsApp icon SVG
const WhatsAppIcon = ({ size = 24, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Share: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const entry = location.state?.entry as BMIEntry;
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Fallback if no entry is provided
  const bmiValue = entry?.bmi.toFixed(1) || "21.8";
  const bmiStatus = entry?.status || "Normal Weight";

  const getStatusDotColor = (status: string) => {
    if (status.toLowerCase().includes('normal')) return 'bg-emerald-400';
    if (status.toLowerCase().includes('under')) return 'bg-amber-400';
    if (status.toLowerCase().includes('over')) return 'bg-orange-400';
    if (status.toLowerCase().includes('obese')) return 'bg-red-400';
    return 'bg-emerald-400';
  };

  const handleShareWhatsApp = () => {
    const text = `Check out my BMI result: ${bmiValue} - ${bmiStatus} on BodyCheck!`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleShareInstagram = async () => {
    // Save the image first
    if (cardRef.current) {
      try {
        const dataUrl = await toPng(cardRef.current, { quality: 0.95 });
        
        // Try to use Web Share API if available (mobile)
        if (navigator.share && navigator.canShare) {
          const response = await fetch(dataUrl);
          const blob = await response.blob();
          const file = new File([blob], 'bodycheck-result.png', { type: 'image/png' });
          
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: 'My BodyCheck Result',
              text: `Check out my BMI result: ${bmiValue} - ${bmiStatus}`
            });
            return;
          }
        }
        
        // Fallback: Download image and provide instructions
        const link = document.createElement('a');
        link.download = `bodycheck-result-${new Date().toISOString().split('T')[0]}.png`;
        link.href = dataUrl;
        link.click();
        
        // Open Instagram if on mobile, otherwise show instructions
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        if (isMobile) {
          // Try to open Instagram app
          window.location.href = 'instagram://camera';
          // Fallback to Instagram web after a delay
          setTimeout(() => {
            window.open('https://www.instagram.com', '_blank');
          }, 500);
        } else {
          alert('Image saved! Open Instagram and share to your Story or Feed.');
        }
      } catch (err) {
        console.error('Failed to share to Instagram:', err);
        alert('Failed to share. Please try saving the image manually.');
      }
    }
  };

  const handleSaveImage = async () => {
    if (cardRef.current) {
      try {
        const dataUrl = await toPng(cardRef.current, { quality: 0.95 });
        const link = document.createElement('a');
        link.download = `bodycheck-result-${new Date().toISOString().split('T')[0]}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('Failed to save image:', err);
        alert('Failed to save image. Please try again.');
      }
    }
  };

  const handleCopyLink = () => {
    const text = `My BMI Result: ${bmiValue} - ${bmiStatus} | Track your health with BodyCheck`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
      alert('Failed to copy to clipboard');
    });
  };

  const shareOptions = [
    { name: 'WhatsApp', icon: WhatsAppIcon, color: 'bg-[#25D366]', iconColor: 'text-white', onClick: handleShareWhatsApp },
    { name: 'Instagram', icon: Instagram, color: 'bg-gradient-to-tr from-amber-500 via-pink-500 to-indigo-500', iconColor: 'text-white', onClick: handleShareInstagram },
    { name: 'Save Image', icon: Download, color: 'bg-slate-800', iconColor: 'text-white', onClick: handleSaveImage },
    { name: copied ? 'Copied!' : 'Copy Text', icon: copied ? Check : Copy, color: 'bg-[#1AC0E6]', iconColor: 'text-white', onClick: handleCopyLink },
  ];

  return (
    <div className="min-h-screen bg-[#F8FBFE] dark:bg-slate-900 flex flex-col animate-in fade-in duration-700 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="fixed top-[-10%] right-[-10%] w-[60%] h-[40%] bg-cyan-400/5 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[60%] h-[40%] bg-blue-500/5 blur-[120px] pointer-events-none"></div>

      {/* Top Header */}
      <div className="flex items-center justify-between px-6 py-12 relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-gray-400 shadow-sm border border-gray-100 dark:border-slate-700"
        >
          <X size={20} />
        </button>
        <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Share Your Result</h1>
        <div className="w-12"></div>
      </div>

      <main className="flex-1 flex flex-col items-center px-6 pt-2 pb-32 relative z-10">
        {/* Premium Share Card */}
        <div ref={cardRef} className="w-full max-w-[340px] aspect-[4/5] rounded-[48px] bg-slate-900 shadow-2xl shadow-cyan-900/40 relative overflow-hidden group">
          {/* Card Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1AC0E6]/20 to-transparent"></div>
          <div className="absolute top-[-20%] right-[-20%] w-[200px] h-[200px] bg-cyan-500/10 rounded-full blur-[80px]"></div>

          <div className="relative z-10 p-10 h-full flex flex-col">
            {/* Card Header */}
            <div className="flex justify-between items-start mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1AC0E6] rounded-xl flex items-center justify-center text-white shadow-xl shadow-cyan-500/20">
                  <Gauge size={24} />
                </div>
                <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-0.5">BodyCheck</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
                <Sparkles size={10} className="text-cyan-400" />
                <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">HEALTH TRACKER</span>
              </div>
            </div>

            {/* Central Metrics Area */}
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-black text-cyan-400 uppercase tracking-[0.3em] mb-4">Diagnostic Result</span>
              <div className="relative">
                <h2 className="text-8xl font-black text-white mb-2 tracking-tighter drop-shadow-xl">{bmiValue}</h2>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 blur-[1px]">
                  <Activity size={24} className="text-[#1AC0E6]" />
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl px-6 py-3 rounded-[24px] flex items-center gap-3 border border-white/10 shadow-lg mt-4">
                <div className={`w-2.5 h-2.5 rounded-full ${getStatusDotColor(bmiStatus)} animate-pulse`}></div>
                <span className="text-xs font-black text-white uppercase tracking-widest">{bmiStatus}</span>
              </div>
            </div>

            {/* Footer / Branding */}
            <div className="mt-auto pt-10 border-t border-white/5 flex items-end justify-between">
              <div>
                <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">Track yours at</p>
                <p className="text-sm font-black text-white">bodycheck.app</p>
              </div>

              {/* Abstract Tech Geometry */}
              <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex flex-wrap p-1.5 gap-1 overflow-hidden opacity-40">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${i % 2 === 0 ? 'bg-[#1AC0E6]' : 'bg-white/20'}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Corner Decorative */}
          <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl group-hover:bg-cyan-500/40 transition-colors"></div>
        </div>

        {/* Distribution Suite */}
        <div className="w-full mt-12 space-y-8">
          <div className="flex items-center gap-4 px-2">
            <div className="h-[1px] flex-1 bg-gray-100 dark:bg-slate-800"></div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Share via</span>
            <div className="h-[1px] flex-1 bg-gray-100 dark:bg-slate-800"></div>
          </div>

          <div className="grid grid-cols-4 gap-6 px-2">
            {shareOptions.map((option) => (
              <button key={option.name} onClick={option.onClick} className="flex flex-col items-center gap-4 group">
                <div className={`w-16 h-16 rounded-[28px] ${option.color} flex items-center justify-center shadow-lg active:scale-95 transition-all group-hover:rotate-3`}>
                  <option.icon size={28} className={option.iconColor} />
                </div>
                <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center leading-tight">
                  {option.name}
                </span>
              </button>
            ))}
          </div>

          {/* Secondary Actions */}
          <div className="bg-white dark:bg-slate-800 rounded-[32px] p-2 border border-gray-100 dark:border-slate-700 shadow-sm mt-4">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-900/50 rounded-[28px] active:scale-[0.98] transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-gray-400">
                  <FileText size={20} />
                </div>
                <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">Detailed PDF Report</span>
              </div>
              <div className="px-3 py-1 bg-amber-500 rounded-lg text-[8px] font-black text-white uppercase tracking-widest">
                PRO FEATURE
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Share;
