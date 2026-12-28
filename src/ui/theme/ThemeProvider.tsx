import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './index';

type Surface = {
  background: string;
  elevated: string;
  fill: string;
  fillHover: string;
  border: string;
  bar: string;
  floating: string;
};

type CustomAction = {
  menuHover: string;
};

declare module '@mui/material/styles' {
  interface Palette {
    surface: Surface;
    customAction: CustomAction;
  }
  interface PaletteOptions {
    surface: Surface;
    customAction: CustomAction;
  }
  interface Theme {
    materialBlur: string;
  }
  interface ThemeOptions {
    materialBlur: string;
  }
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </MuiThemeProvider>
  );
};
