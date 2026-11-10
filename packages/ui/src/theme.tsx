import type { ReactNode } from 'react'
import { CssBaseline } from '@granicus/gds-core/CssBaseline'
import { GDSThemeProvider } from '@granicus/gds-core/GDSThemeProvider'

/** Shared Granicus light theme. Begur screens compose GDS components inside it. */
export function AppTheme({ children }: { children: ReactNode }) {
  return (
    <GDSThemeProvider mode="light">
      <CssBaseline />
      {children}
    </GDSThemeProvider>
  )
}
