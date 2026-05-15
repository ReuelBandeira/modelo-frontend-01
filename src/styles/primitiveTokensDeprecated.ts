import { COLORS_DEPRECATED } from '@/styles/colors';

const FontSize = {
  h1: `${40 / 16}rem`,
  h2: `${32 / 16}rem`,
  h3: `${26 / 16}rem`,
  h4: `${20 / 16}rem`,
  h5: `${18 / 16}rem`,
  h6: `${16 / 16}rem`,
  p: `${14 / 16}rem`,
  label: `${12 / 16}rem`,
} as const;

const Spacing = {
  'spacing-none': `${0 / 16}rem`,
  'spacing-xxxs': `${2 / 16}rem`,
  'spacing-xxs': `${4 / 16}rem`,
  'spacing-xs': `${8 / 16}rem`,
  'spacing-sm': `${12 / 16}rem`,
  'spacing-md': `${16 / 16}rem`,
  'spacing-lg': `${20 / 16}rem`,
  'spacing-x': `${24 / 16}rem`,
  'spacing-xl': `${28 / 16}rem`,
  'spacing-xxl': `${32 / 16}rem`,
  'spacing-xxxl': `${36 / 16}rem`,
} as const;

const Roundness = {
  'corner-xxs': '2px',
  'corner-sm': '4px',
  'corner-m': '6px',
  'corner-md': '8px',
  'corner-lg': '12px',
  'corner-x': '16px',
  'corner-xl': '20px',
  'corner-xxl': '24px',
} as const;

export const DesignSystemPrimitiveColorsDeprecated = {
  colors: {
    primary: {
      'brandcolor-100': COLORS_DEPRECATED.primary[100],
      'brandcolor-200': COLORS_DEPRECATED.primary[200],
      'brandcolor-300': COLORS_DEPRECATED.primary[300],
      'brandcolor-400': COLORS_DEPRECATED.primary[400],
      'brandcolor-500': COLORS_DEPRECATED.primary[500],
      'brandcolor-600': COLORS_DEPRECATED.primary[600],
      'brandcolor-700': COLORS_DEPRECATED.primary[700],
      'brandcolor-800': COLORS_DEPRECATED.primary[800],
      'brandcolor-900': COLORS_DEPRECATED.primary[900],
    },
    secondary: {
      ...COLORS_DEPRECATED.secondary,
    },
    'neutral-grey': {
      'neutral-bg-50': COLORS_DEPRECATED.grey[50],
      'neutral-100': COLORS_DEPRECATED.grey[100],
      'neutral-200': COLORS_DEPRECATED.grey[200],
      'neutral-300': COLORS_DEPRECATED.grey[300],
      'neutral-400': COLORS_DEPRECATED.grey[400],
      'neutral-500': COLORS_DEPRECATED.grey[500],
      'neutral-600': COLORS_DEPRECATED.grey[600],
      'neutral-700': COLORS_DEPRECATED.grey[700],
      'neutral-800': COLORS_DEPRECATED.grey[800],
      'neutral-900': COLORS_DEPRECATED.grey[900],
      'neutral-extra-01': COLORS_DEPRECATED.extraNeutral['01'],
      'neutral-extra-02': COLORS_DEPRECATED.extraNeutral['02'],
      'neutral-extra-03': COLORS_DEPRECATED.extraNeutral['03'],
    },
    'black-and-white': {
      white: COLORS_DEPRECATED.common.white,
      black: COLORS_DEPRECATED.common.black,
    },
    'success-green': {
      'green-100': COLORS_DEPRECATED.success[100],
      'green-500': COLORS_DEPRECATED.success[500],
      'green-900': COLORS_DEPRECATED.success[900],
    },
    'error-red': {
      'red-100': COLORS_DEPRECATED.error[100],
      'red-500': COLORS_DEPRECATED.error[500],
      'red-900': COLORS_DEPRECATED.error[900],
    },
    'warning-yellow': {
      'yellow-100': COLORS_DEPRECATED.warning[100],
      'yellow-500': COLORS_DEPRECATED.warning[500],
      'yellow-900': COLORS_DEPRECATED.warning[900],
    },
  },
  font: "'Inter', sans-serif",
  'font-size': {
    ...FontSize,
  },
  spacing: {
    ...Spacing,
  },
  roundness: {
    ...Roundness,
  },
} as const;
