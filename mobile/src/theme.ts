// ===== BRAIN-HEALTHY DARK THEME FOR MOBILE =====
// Research-based color choices:
// - Warm teal (#2ec4b6) replaces cyan to reduce melatonin suppression from blue light (460-480nm)
// - Warm dark backgrounds (#121224) avoid pure-black halation that causes eye strain
// - High contrast text (#fff on dark) meets WCAG AAA for cognitive accessibility
// - Reduced glow intensity lowers cognitive load during extended use

export const Colors = {
  // Backgrounds
  bgPrimary: '#121224',
  bgSecondary: '#1a1a3a',
  bgElevated: 'rgba(26, 26, 58, 0.95)',
  bgCard: 'rgba(255, 255, 255, 0.04)',
  bgCardHover: 'rgba(255, 255, 255, 0.07)',

  // Accents
  primary: '#2ec4b6',
  primaryLight: '#5dd5c9',
  secondary: '#a855f7',
  accent: '#2ec4b6',

  // Text
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textMuted: 'rgba(255, 255, 255, 0.4)',

  // Status
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',

  // Glass
  glassBorder: 'rgba(255, 255, 255, 0.08)',
  glassBg: 'rgba(255, 255, 255, 0.03)',
  glassHighlight: 'rgba(46, 196, 182, 0.08)',

  // Gradients
  gradientPrimary: ['#2ec4b6', '#a855f7'] as const,
  gradientGlow: ['rgba(46, 196, 182, 0.3)', 'transparent'] as const,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Shadows = {
  glow: {
    shadowColor: '#2ec4b6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 8,
  },
};
