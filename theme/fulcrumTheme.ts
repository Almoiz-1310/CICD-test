import { createTheme } from '@mui/material/styles';
import { fulcrumBrand } from '@/lib/brand';

/** Fulcrum COE portal — MUI theme (internal tool, light maintenance) */
export const fulcrumTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: fulcrumBrand.red,
      dark: fulcrumBrand.redFooter,
      contrastText: '#ffffff',
    },
    secondary: {
      main: fulcrumBrand.blue,
      contrastText: '#ffffff',
    },
    background: {
      default: fulcrumBrand.greyBackground,
      paper: '#ffffff',
    },
    text: {
      primary: fulcrumBrand.darkGrey,
      secondary: fulcrumBrand.grey,
    },
    divider: 'rgba(0, 0, 0, 0.12)',
  },
  typography: {
    fontFamily:
      "'Proxima Nova', 'Poppins', Arial, Helvetica, sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 1,
        color: 'inherit',
      },
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: fulcrumBrand.darkGrey,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
});
