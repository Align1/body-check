import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  User,
  Settings as SettingsIcon,
  LayoutGrid,
  Moon,
  Sun,
  Trash2,
  Info,
  Target,
  Mail,
  Calendar,
  Users,
  Crown,
  ShieldCheck,
  Bell,
  Smartphone,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserProfile, WeightUnit } from '../types';

interface SettingsProps {
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  unitSystem: WeightUnit;
  onToggleUnitSystem: () => void;
  onClearData: () => void;
}

const Settings: React.FC<SettingsProps> = ({
  profile,
  onUpdateProfile,
  isDarkMode,
  onToggleDarkMode,
  unitSystem,
  onToggleUnitSystem,
  onClearData
}) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveSuccess, setSaveSuccess] = useState(false);

  const validateProfile = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!editedProfile.name || editedProfile.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (editedProfile.age && (editedProfile.age < 1 || editedProfile.age > 120)) {
      newErrors.age = 'Age must be between 1 and 120';
    }
    
    if (editedProfile.height && (editedProfile.height < 50 || editedProfile.height > 300)) {
      newErrors.height = 'Height must be between 50cm and 300cm';
    }
    
    if (editedProfile.targetWeight && (editedProfile.targetWeight < 2 || editedProfile.targetWeight > 500)) {
      newErrors.targetWeight = 'Weight must be between 2kg and 500kg';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveProfile = () => {
    if (!validateProfile()) return;
    
    onUpdateProfile(editedProfile);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const currentWeightUnit = unitSystem === WeightUnit.KG ? 'kg' : 'lbs';

  return (
    <div className="min-h-screen pb-32 px-6 pt-12 bg-[#F8FBFE] dark:bg-slate-900 transition-colors animate-in fade-in slide-in-from-right-4 duration-700">
      {/* Ambient Background Glow */}
      <div className="fixed top-0 right-0 w-[40%] h-[30%] bg-cyan-400/5 blur-[100px] pointer-events-none"></div>

      {/* Header Navigation */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-center text-gray-900 dark:text-white active:scale-95 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Preferences</h1>
        <button
          onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
          className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${isEditing ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white dark:bg-slate-800 text-cyan-500 border border-gray-100 dark:border-slate-700 shadow-sm'}`}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
      </div>

      {/* Profile Hero Section */}
      <div className="relative mb-8 pt-4">
        <div className="bg-gradient-to-br from-[#1AC0E6] to-[#0D9488] rounded-[48px] p-8 text-white shadow-2xl shadow-cyan-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="flex items-center gap-6 relative z-10">
            <div className="relative">
              <div className="w-24 h-24 rounded-[32px] bg-white/20 backdrop-blur-md border border-white/30 p-1">
                <div className="w-full h-full rounded-[28px] bg-white flex items-center justify-center overflow-hidden">
                  <User size={48} className="text-cyan-500" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-white text-cyan-500 shadow-lg flex items-center justify-center">
                <Smartphone size={18} />
              </div>
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div>
                  <input
                    value={editedProfile.name}
                    onChange={(e) => {
                      setEditedProfile({ ...editedProfile, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    className={`w-full bg-white/10 border rounded-xl px-3 py-1 text-2xl font-black text-white outline-none focus:bg-white/20 ${errors.name ? 'border-red-400' : 'border-white/20'}`}
                  />
                  {errors.name && <p className="text-red-300 text-xs mt-1">{errors.name}</p>}
                </div>
              ) : (
                <h2 className="text-3xl font-black text-white leading-tight truncate">{profile.name}</h2>
              )}
              <div className="flex items-center gap-2 mt-1 opacity-80">
                <Mail size={12} />
                <span className="text-xs font-bold truncate max-w-[150px]">{profile.email || 'Complete profile'}</span>
              </div>
            </div>
          </div>

          {/* Stats Summary Bubble */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Status</p>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck size={14} className="text-emerald-300" />
                <span className="text-sm font-black">Verified Member</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Joined</p>
              <p className="text-sm font-black mt-1">
                {profile.joinedDate
                  ? new Date(profile.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                  : 'Member'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Gating / Status */}
      <div
        onClick={() => navigate('/premium')}
        className={`mb-8 p-6 rounded-[32px] cursor-pointer transition-all active:scale-[0.98] relative overflow-hidden group ${profile.subscription?.plan !== 'free'
          ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-500/10'
          : 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-sm'}`}
      >
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${profile.subscription?.plan !== 'free' ? 'bg-white/20' : 'bg-amber-50 text-amber-500'}`}>
              <Crown size={28} className={profile.subscription?.plan !== 'free' ? 'fill-white text-white' : ''} />
            </div>
            <div>
              <h3 className={`text-lg font-black ${profile.subscription?.plan !== 'free' ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {profile.subscription?.plan === 'free' ? 'Upgrade to Pro Fitness' : 'Pro Fitness Active'}
              </h3>
              <p className={`text-xs font-bold leading-relaxed ${profile.subscription?.plan !== 'free' ? 'text-white/70' : 'text-gray-400'}`}>
                {profile.subscription?.plan === 'free' ? 'Unlimited logs, macros & body composition.' : `Plan expires: ${new Date(profile.subscription?.expiryDate || '').toLocaleDateString()}`}
              </p>
            </div>
          </div>
          <ChevronRight size={24} className={profile.subscription?.plan !== 'free' ? 'text-white/40' : 'text-gray-300'} />
        </div>
        {profile.subscription?.plan !== 'free' && (
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        )}
      </div>

      {/* Settings Group: Physical Data */}
      <div className="mb-8">
        <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 mb-4">Body Profile</h3>
        <div className="bg-white dark:bg-slate-800 rounded-[32px] p-2 border border-gray-100 dark:border-slate-700 shadow-sm space-y-1">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-5 bg-gray-50 dark:bg-slate-900/50 rounded-[28px] border border-transparent hover:border-cyan-100 dark:hover:border-cyan-900/30 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <Calendar size={14} className="text-orange-400" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Age</span>
              </div>
              {isEditing ? (
                <div>
                  <input 
                    type="number" 
                    value={editedProfile.age} 
                    onChange={e => {
                      setEditedProfile({ ...editedProfile, age: parseInt(e.target.value) || 0 });
                      if (errors.age) setErrors({ ...errors, age: '' });
                    }} 
                    className={`w-full bg-white dark:bg-slate-800 rounded-xl px-3 py-1 font-black text-xl text-cyan-500 outline-none ${errors.age ? 'border border-red-400' : ''}`}
                    min="1"
                    max="120"
                  />
                  {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                </div>
              ) : (
                <p className="text-2xl font-black text-gray-900 dark:text-white">{profile.age}</p>
              )}
            </div>
            <div className="p-5 bg-gray-50 dark:bg-slate-900/50 rounded-[28px] border border-transparent hover:border-cyan-100 dark:hover:border-cyan-900/30 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <Users size={14} className="text-indigo-400" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gender</span>
              </div>
              {isEditing ? (
                <select value={editedProfile.gender} onChange={e => setEditedProfile({ ...editedProfile, gender: e.target.value })} className="w-full bg-white dark:bg-slate-800 rounded-xl px-3 py-1 font-black text-sm text-cyan-500 outline-none capitalize">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              ) : (
                <p className="text-2xl font-black text-gray-900 dark:text-white capitalize">{profile.gender}</p>
              )}
            </div>
          </div>
          <div className="p-5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center text-orange-400 group-hover:rotate-12 transition-transform">
                <Target size={24} />
              </div>
              <div>
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Target Weight</h4>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input type="number" value={editedProfile.targetWeight} onChange={e => setEditedProfile({ ...editedProfile, targetWeight: parseFloat(e.target.value) })} className="w-24 bg-gray-100 dark:bg-slate-900 rounded-xl px-3 py-1 font-black text-lg text-cyan-500 outline-none" />
                    <span className="font-black text-gray-300 uppercase text-xs">{currentWeightUnit}</span>
                  </div>
                ) : (
                  <p className="text-lg font-black text-[#1AC0E6]">{profile.targetWeight} {currentWeightUnit}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Group: Preferences */}
      <div className="mb-8">
        <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 mb-4">General Preferences</h3>
        <div className="bg-white dark:bg-slate-800 rounded-[32px] p-2 border border-gray-100 dark:border-slate-700 shadow-sm space-y-1">
          <button onClick={onToggleUnitSystem} className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-slate-900/50 rounded-[24px] transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center text-emerald-400">
                <Globe size={24} />
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 dark:text-white">Unit System</h4>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{unitSystem === WeightUnit.KG ? "Metric (kg/cm)" : "Imperial (lb/ft)"}</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>

          <div className="w-full text-left p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isDarkMode ? 'bg-slate-700 text-amber-400' : 'bg-amber-50 text-amber-500'}`}>
                {isDarkMode ? <Moon size={24} /> : <Sun size={24} />}
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 dark:text-white">Dark Mode</h4>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{isDarkMode ? 'On — Dark Theme' : 'Off — Light Theme'}</p>
              </div>
            </div>
            <button
              onClick={onToggleDarkMode}
              className={`w-14 h-8 rounded-full transition-all duration-300 relative ${isDarkMode ? 'bg-cyan-500' : 'bg-gray-200 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${isDarkMode ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          <button className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-slate-900/50 rounded-[24px] transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-400">
                <Bell size={24} />
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 dark:text-white">Smart Reminders</h4>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Push Notifications</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        </div>
      </div>

      {/* Settings Group: Security & Support */}
      <div className="mb-12">
        <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 mb-4">Security & Legal</h3>
        <div className="bg-white dark:bg-slate-800 rounded-[32px] p-2 border border-gray-100 dark:border-slate-700 shadow-sm space-y-1">
          <button onClick={onClearData} className="w-full text-left p-4 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-[24px] transition-all group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Trash2 size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-gray-900 dark:text-white group-hover:text-red-500 transition-colors">Emergency Clear</h4>
                  <p className="text-[10px] font-black text-red-300 dark:text-red-900 uppercase tracking-widest">Danger Zone</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-red-300" />
            </div>
          </button>

          <button className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-slate-900/50 rounded-[24px] transition-all flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center text-gray-500">
                <Info size={24} />
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 dark:text-white">App Integrity</h4>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Version v2.4.1 (Build 42)</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="text-center pb-8 flex flex-col items-center gap-2">
        <div className="h-[1px] w-8 bg-gray-200 dark:bg-slate-800"></div>
        <p className="text-[10px] font-black text-gray-300 dark:text-gray-600 tracking-[0.4em] uppercase">
          Innovating Health Data
        </p>
      </div>
    </div>
  );
};

export default Settings;
