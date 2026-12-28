import { alpha, createTheme } from '@mui/material/styles';

// The colors of the iOS app in dark mode, so that both products look the same.
const colors = {
  indigo: '#6d7cff',
  accentSoft: '#a5a4ff',
  background: '#000000',
  surface: '#1c1c1e',
  surfaceElevated: '#2c2c2e',
  fill: 'rgba(120, 120, 128, 0.32)',
  fillHover: 'rgba(120, 120, 128, 0.44)',
  separator: 'rgba(84, 84, 88, 0.65)',
  label: '#ffffff',
  secondaryLabel: 'rgba(235, 235, 245, 0.6)',
  tertiaryLabel: 'rgba(235, 235, 245, 0.3)',
  green: '#30d158',
  orange: '#ff9f0a',
  red: '#ff453a',
};

// Apple devices use their own system font, as the app does. Other devices load
// Inter, which has almost the same letter shapes.
const fontFamily = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Inter Variable"',
  '"Segoe UI"',
  'Roboto',
  'sans-serif',
].join(',');

const materialBlur = 'saturate(180%) blur(20px)';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colors.indigo,
      light: colors.accentSoft,
      dark: '#5a68e6',
      contrastText: '#ffffff',
    },
    success: { main: colors.green },
    warning: { main: colors.orange },
    error: { main: colors.red },
    info: { main: colors.accentSoft },
    background: { default: colors.background, paper: colors.surface },
    text: {
      primary: colors.label,
      secondary: colors.secondaryLabel,
      disabled: colors.tertiaryLabel,
    },
    divider: colors.separator,
    surface: {
      background: colors.surface,
      elevated: colors.surfaceElevated,
      fill: colors.fill,
      fillHover: colors.fillHover,
      border: colors.separator,
      bar: 'rgba(0, 0, 0, 0.72)',
      floating: 'rgba(44, 44, 46, 0.82)',
    },
    customAction: {
      menuHover: 'rgba(120, 120, 128, 0.24)',
    },
  },
  materialBlur,
  typography: {
    fontFamily,
    h1: {
      fontSize: 34,
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: 22,
      fontWeight: 700,
      lineHeight: 1.27,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontSize: 20,
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
    },
    subtitle1: { fontSize: 17, fontWeight: 600, lineHeight: 1.3 },
    subtitle2: { fontSize: 15, fontWeight: 600, lineHeight: 1.35 },
    body1: { fontSize: 17, lineHeight: 1.4, letterSpacing: '-0.01em' },
    body2: { fontSize: 15, lineHeight: 1.4, letterSpacing: '-0.005em' },
    caption: { fontSize: 13, lineHeight: 1.4, letterSpacing: 0 },
    button: { letterSpacing: '-0.01em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::selection': { backgroundColor: alpha(colors.indigo, 0.5) },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: 999,
          '&.Mui-focusVisible': {
            outline: `2px solid ${colors.accentSoft}`,
            outlineOffset: 2,
          },
        },
        contained: {
          '&.Mui-disabled': {
            color: colors.secondaryLabel,
            backgroundColor: colors.fill,
          },
        },
        outlined: {
          color: colors.label,
          borderColor: colors.separator,
          backgroundColor: colors.fill,
          '&:hover': {
            borderColor: colors.separator,
            backgroundColor: colors.fillHover,
          },
        },
        text: { color: colors.accentSoft },
        sizeSmall: { padding: '5px 14px', fontSize: 15 },
        sizeMedium: { padding: '8px 20px', fontSize: 15 },
        sizeLarge: { padding: '12px 28px', fontSize: 17, lineHeight: 1.5 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `2px solid ${colors.accentSoft}` },
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontSize: 20, fontWeight: 700, padding: '20px 20px 12px' },
      },
    },
    MuiDialogContent: { styleOverrides: { root: { padding: '0 20px 20px' } } },
    MuiDialogActions: { styleOverrides: { root: { padding: '0 20px 20px' } } },
    MuiMenuItem: {
      styleOverrides: { root: { borderRadius: 10, minHeight: 44 } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: 13,
          backgroundColor: colors.surfaceElevated,
          borderRadius: 8,
        },
      },
    },
    // Tabs look like a segmented control.
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 0,
          padding: 3,
          borderRadius: 999,
          backgroundColor: colors.fill,
        },
        indicator: {
          top: 0,
          bottom: 0,
          height: '100%',
          borderRadius: 999,
          backgroundColor: 'rgba(142, 142, 147, 0.6)',
        },
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          zIndex: 1,
          minHeight: 34,
          padding: '6px 16px',
          borderRadius: 999,
          fontSize: 15,
          fontWeight: 600,
          textTransform: 'none',
          color: colors.label,
          '&.Mui-selected': { color: colors.label },
          '&.Mui-focusVisible': { outline: `2px solid ${colors.accentSoft}` },
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        rail: { opacity: 1, backgroundColor: colors.fill },
        thumb: { backgroundColor: '#ffffff' },
        mark: { backgroundColor: colors.secondaryLabel },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontSize: 15, fontWeight: 600, height: 36, borderRadius: 999 },
        label: { paddingLeft: 16, paddingRight: 16 },
        outlined: {
          backgroundColor: colors.fill,
          borderColor: colors.separator,
        },
      },
    },
  },
});
