import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router'
import Box from '@mui/material/Box'

import { brand, navLinks, trailingLinks, yieldLinks } from '@/brand.ts'
import { Logo } from '@/shell/logo.tsx'

/** Real CSS pixels. This bar sits outside the scaled desktop frame. */
export const phoneBar = 72

/** Visible ink of logo-color.png, which has empty space around the mark. */
const logoInk = { top: 200, height: 522, file: 942 } as const
const logoVisible = 56
const logoImage = (logoVisible * logoInk.file) / logoInk.height
const logoShift = (logoInk.top / logoInk.file) * logoImage

const itemType = {
  fontFamily: brand.gothamBold,
  fontWeight: 700,
  fontSize: 16,
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: brand.ink,
  textDecoration: 'none',
  textAlign: 'center' as const,
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
      {open ? (
        <path d="M2 2l18 12M20 2L2 14" stroke={brand.ink} strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M1 1.5h20M1 8h20M1 14.5h20" stroke={brand.ink} strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : undefined }}>
      <path d="M1 1.5l5 5 5-5" stroke={brand.ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const rowSx = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 52,
  borderBottom: '1px solid rgba(29, 57, 47, 0.12)',
  ...itemType,
} as const

export function PhoneHeader() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [yieldsOpen, setYieldsOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    setYieldsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const close = () => {
    setOpen(false)
    setYieldsOpen(false)
  }

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        bgcolor: brand.cream,
      }}
    >
      <Box sx={{ height: phoneBar, display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: '16px' }}>
        <RouterLink to="/" aria-label="Begur Coffee LLP home" onClick={close} style={{ lineHeight: 0, textDecoration: 'none' }}>
          <Box sx={{ height: logoVisible, overflow: 'hidden' }}>
            <Box sx={{ marginTop: `-${logoShift}px` }}>
              <Logo height={logoImage} />
            </Box>
          </Box>
        </RouterLink>
        <Box
          component="button"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen((current) => !current)}
          sx={{
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            p: 0,
            bgcolor: 'transparent',
            cursor: 'pointer',
          }}
        >
          <MenuIcon open={open} />
        </Box>
      </Box>
      {open ? (
        <Box
          id="phone-menu"
          component="nav"
          aria-label="Primary"
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            maxHeight: `calc(100vh - ${phoneBar}px)`,
            overflow: 'auto',
            bgcolor: brand.cream,
            boxShadow: '0 12px 28px rgba(29, 57, 47, 0.16)',
          }}
        >
          {navLinks.map((link) => (
            <Box key={link.to} component={RouterLink} to={link.to} onClick={close} sx={rowSx}>
              {link.label}
            </Box>
          ))}
          <Box sx={{ ...rowSx, p: 0 }}>
            <Box component={RouterLink} to="/yields" onClick={close} sx={{ ...itemType, flex: 1, py: '16px', pl: '44px' }}>
              Yields
            </Box>
            <Box
              component="button"
              type="button"
              aria-label="Show Yields pages"
              aria-expanded={yieldsOpen}
              onClick={() => setYieldsOpen((current) => !current)}
              sx={{
                width: 44,
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                bgcolor: 'transparent',
                cursor: 'pointer',
              }}
            >
              <Chevron open={yieldsOpen} />
            </Box>
          </Box>
          {yieldsOpen
            ? yieldLinks.map((link) => (
                <Box
                  key={link.to}
                  component={RouterLink}
                  to={link.to}
                  onClick={close}
                  sx={{ ...rowSx, fontSize: 14, bgcolor: 'rgba(29, 57, 47, 0.04)' }}
                >
                  {link.label}
                </Box>
              ))
            : null}
          {trailingLinks.map((link) => (
            <Box key={link.to} component={RouterLink} to={link.to} onClick={close} sx={rowSx}>
              {link.label}
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  )
}
