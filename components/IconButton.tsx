import React from 'react';
import { LucideIcon, User, UserRound } from 'lucide-react';
import { triggerHaptic, HapticPattern } from '../utils/haptics';

interface IconButtonProps {
  icon: LucideIcon;
  onClick?: () => void;
  isSelected?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'gender' | 'activity' | 'circular';
  color?: string;
  bgColor?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
  hapticPattern: HapticPattern;
}

const sizeMap = {
  sm: { container: 'w-10 h-10', icon: 20 },
  md: { container: 'w-12 h-12', icon: 24 },
  lg: { container: 'w-14 h-14', icon: 28 },
  xl: { container: 'w-16 h-16', icon: 32 },
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onClick,
  isSelected = false,
  size = 'md',
  variant = 'default',
  color = 'text-gray-500',
  bgColor = 'bg-gray-200',
  label,
  className = '',
  disabled = false,
  hapticPattern: HapticPattern = 'light',
}) => {
  const { container, icon } = sizeMap[size];

  const handleClick = () => {
    if (disabled) return;
    triggerHaptic(hapticPattern);
    onClick?.();
  };

  // Variant styles
  const variantStyles = {
    default: `${isSelected ? 'bg-[#29b6e8] text-white' : `${bgColor} dark:bg-slate-700 ${color}`}`,
    gender: `${isSelected ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'}`,
    activity: `${isSelected ? 'bg-white dark:bg-slate-900 shadow-lg' : 'bg-white dark:bg-slate-700'}`,
    circular: `rounded-full ${isSelected ? 'bg-[#29b6e8] text-white' : `${bgColor} ${color}`}`,
  };

  const baseClasses = `
    ${container}
    rounded-2xl
    flex items-center justify-center
    transition-all duration-300
    ${variantStyles[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'}
    ${className}
  `;

  if (label) {
    return (
      <button
        onClick={handleClick}
        disabled={disabled}
        className="flex flex-col items-center gap-2 group"
      >
        <div className={baseClasses}>
          <Icon size={icon} strokeWidth={2} />
        </div>
        <span className={`text-sm font-bold transition-colors ${isSelected ? 'text-[#29b6e8]' : 'text-gray-600 dark:text-gray-400'}`}>
          {label}
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={baseClasses}
    >
      <Icon size={icon} strokeWidth={2} />
    </button>
  );
};

// Specialized Gender Icon Button
interface GenderIconButtonProps {
  gender: 'male' | 'female';
  isSelected: boolean;
  onClick: () => void;
  size?: 'md' | 'lg';
}

export const GenderIconButton: React.FC<GenderIconButtonProps> = ({
  gender,
  isSelected,
  onClick,
  size = 'lg',
}) => {
  const Icon = gender === 'male' ? User : UserRound;
  const label = gender === 'male' ? 'Male' : 'Female';

  return (
    <button
      onClick={() => {
        triggerHaptic('medium');
        onClick();
      }}
      className={`flex-1 max-w-[148px] rounded-[20px] p-5 pt-5 pb-4 text-center transition-all border-[2.5px] ${
        isSelected 
          ? 'bg-cyan-50 dark:bg-cyan-900/20 border-[#29b6e8]' 
          : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
      }`}
    >
      <div className={`${size === 'lg' ? 'w-16 h-16' : 'w-14 h-14'} rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all ${
        isSelected ? 'bg-[#29b6e8] text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400'
      }`}>
        <Icon size={size === 'lg' ? 36 : 32} strokeWidth={2} />
      </div>
      <span className="font-[Nunito] font-bold text-base text-gray-900 dark:text-white">{label}</span>
    </button>
  );
};

// Activity Level Icon Button
interface ActivityIconButtonProps {
  icon: LucideIcon;
  label: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
  color: string;
  bgColor: string;
}

export const ActivityIconButton: React.FC<ActivityIconButtonProps> = ({
  icon: Icon,
  label,
  description,
  isSelected,
  onClick,
  color,
  bgColor,
}) => {
  return (
    <button
      onClick={() => {
        triggerHaptic('light');
        onClick();
      }}
      className={`w-full p-5 rounded-[24px] text-left transition-all border-[2.5px] flex items-center gap-5 ${
        isSelected 
          ? `${bgColor} dark:bg-opacity-20 border-current ${color}` 
          : 'bg-gray-100 dark:bg-slate-800 border-transparent hover:bg-gray-50 dark:hover:bg-slate-700'
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${
        isSelected ? 'bg-white dark:bg-slate-900 shadow-lg' : 'bg-white dark:bg-slate-700'
      }`}>
        <Icon size={28} className={isSelected ? color : 'text-gray-400 dark:text-gray-500'} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-[Nunito] font-extrabold text-base mb-1 ${isSelected ? color : 'text-gray-900 dark:text-white'}`}>
          {label}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed whitespace-pre-line">{description}</p>
      </div>
      {isSelected && (
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${color} bg-current`}>
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      )}
    </button>
  );
};

export default IconButton;
