import type { ReactNode } from 'react'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider, createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    background: { default: '#f2efe6', paper: '#f2efe6' },
    primary: { main: '#1d392f' },
    secondary: { main: '#cc494e' },
    error: { main: '#cc494e' },
    text: { primary: '#1d392f' },
  },
  typography: {
    fontFamily: '"Avenir Next", sans-serif',
    fontWeightRegular: 600,
    button: { textTransform: 'none', fontWeight: 600 },
  },
})

/** Shared light theme. Begur screens compose public Material UI components inside it. */
export function AppTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
