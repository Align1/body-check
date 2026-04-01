// Haptic feedback utility for enhanced tactile experience
// Uses the Vibration API when available

export const HapticPatterns = {
  light: [10],
  medium: [20],
  heavy: [30],
  success: [10, 50, 10],
  error: [30, 50, 30],
  warning: [20, 30, 20],
  selection: [5],
} as const;

export type HapticPattern = keyof typeof HapticPatterns;

/**
 * Trigger haptic feedback
 * @param pattern - The vibration pattern to use
 * @returns boolean indicating if vibration was triggered
 */
export const triggerHaptic = (pattern: HapticPattern = 'light'): boolean => {
  if (typeof navigator === 'undefined' || !navigator.vibrate) {
    return false;
  }
  
  try {
    navigator.vibrate(HapticPatterns[pattern]);
    return true;
  } catch {
    return false;
  }
};

/**
 * Higher order function to add haptic feedback to click handlers
 * @param handler - The original click handler
 * @param pattern - The vibration pattern to use
 * @returns Enhanced handler with haptic feedback
 */
export const withHaptic = <T extends (...args: any[]) => any>(
  handler: T,
  pattern: HapticPattern = 'light'
): ((...args: Parameters<T>) => ReturnType<T>) => {
  return (...args: Parameters<T>): ReturnType<T> => {
    triggerHaptic(pattern);
    return handler(...args);
  };
};

/**
 * React hook for haptic feedback
 * @returns Object with haptic trigger functions
 */
export const useHaptics = () => {
  const isSupported = typeof navigator !== 'undefined' && !!navigator.vibrate;
  
  return {
    isSupported,
    trigger: triggerHaptic,
    light: () => triggerHaptic('light'),
    medium: () => triggerHaptic('medium'),
    heavy: () => triggerHaptic('heavy'),
    success: () => triggerHaptic('success'),
    error: () => triggerHaptic('error'),
    warning: () => triggerHaptic('warning'),
    selection: () => triggerHaptic('selection'),
  };
};

export default triggerHaptic;
