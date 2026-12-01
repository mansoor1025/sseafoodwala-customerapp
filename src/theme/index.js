// SeafoodWala design tokens.
// Brand values come from the Figma variables ("Primary Color", "Secondery Color",
// "Button and Other Color"). Everything else is derived from them so the whole
// app draws from one palette, one type scale and one spacing scale.
import { Platform } from 'react-native';

export const colors = {
  // Brand
  primary: '#07427A', // Deep sea — brand, prices, selected states
  primaryDark: '#05325D',
  primarySoft: '#E6EEF6', // tinted fills behind blue content
  secondary: '#4086C2', // Harbour — links, info
  accent: '#FD8D1F', // Catch orange — one primary action per screen, offers
  accentPressed: '#E77A10',
  accentSoft: '#FFF1E2',

  // Neutrals
  ink: '#0F2B46', // primary text
  inkMuted: '#5A6E82', // secondary text
  inkSubtle: '#8C9BAB', // placeholders, captions
  line: '#E2E9F0', // borders, dividers
  surface: '#F3F7FA', // page background ("ice")
  card: '#FFFFFF',
  white: '#FFFFFF',
  scrim: 'rgba(8, 26, 44, 0.45)',

  // Feedback
  success: '#1B8A5A',
  successSoft: '#E5F5EC',
  danger: '#D64545',
  dangerSoft: '#FDECEC',
  warning: '#B26A00',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const radius = {
  sm: 8, // inputs, chips, small controls
  md: 12, // cards, buttons
  lg: 20, // sheets, hero blocks
  pill: 999,
};

export const fonts = {
  regular: 'InstrumentSans-Regular',
  medium: 'InstrumentSans-Medium',
  semibold: 'InstrumentSans-SemiBold',
  bold: 'InstrumentSans-Bold',
};

// One type scale. Never go below 12 for readable text.
export const type = {
  display: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34 },
  title: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 28 },
  heading: { fontFamily: fonts.semibold, fontSize: 18, lineHeight: 24 },
  subheading: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  small: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 20 },
};

const shadow = (elevation, opacity, radiusPx, y) =>
  Platform.select({
    ios: {
      shadowColor: '#0F2B46',
      shadowOpacity: opacity,
      shadowRadius: radiusPx,
      shadowOffset: { width: 0, height: y },
    },
    android: { elevation },
    default: {},
  });

export const shadows = {
  none: {},
  card: shadow(2, 0.06, 10, 4),
  raised: shadow(6, 0.1, 16, 6),
  bar: shadow(12, 0.08, 12, -2), // sticky bottom bars
};

export const layout = {
  screenPadding: spacing.lg,
  touchTarget: 44,
  headerHeight: 56,
  productImageRatio: 4 / 3,
};

const theme = { colors, spacing, radius, fonts, type, shadows, layout };
export default theme;
