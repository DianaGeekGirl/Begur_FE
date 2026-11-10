import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router'
import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsButton } from '@granicus/gds-core/GdsButton'
import { GdsDrawer } from '@granicus/gds-core/GdsDrawer'
import { GdsIconButton } from '@granicus/gds-core/GdsIconButton'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'
import { MenuIcon } from '@granicus/gds-core/MenuIcon'

import { brand, draft, navLinks, trailingLinks, yieldLinks } from '@/brand.ts'
import { Logo } from '@/shell/logo.tsx'

const navFont = {
  fontFamily: 'Montserrat, sans-serif',
  fontWeight: 700,
} as const

const linkSx = {
  color: brand.ink,
  ...navFont,
  fontSize: draft.nav,
  letterSpacing: '0.1em',
  lineHeight: 1.1,
  textAlign: 'center',
  textTransform: 'uppercase',
  textDecoration: 'none',
} as const

function NavLink({ label, lines, to }: { label: string; lines: readonly string[]; to: string }) {
  return (
    <RouterLink to={to} aria-label={label} style={{ textDecoration: 'none' }}>
      <GdsTypography className="begur-nav" sx={linkSx}>
        {lines.map((line) => (
          <span key={line} style={{ display: 'block', ...navFont }}>
            {line}
          </span>
        ))}
      </GdsTypography>
    </RouterLink>
  )
}

function yieldsMenuRequested(state: unknown) {
  return Boolean(state && typeof state === 'object' && 'yieldsMenu' in state && (state as { yieldsMenu?: boolean }).yieldsMenu)
}

export function SiteHeader({ tall = false }: { tall?: boolean }) {
  const location = useLocation()
  const [yieldsOpen, setYieldsOpen] = useState(() => yieldsMenuRequested(location.state))
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <GdsBox
      component="header"
      sx={{
        position: 'relative',
        zIndex: 30,
        height: tall ? 240 : draft.pageHeader,
        bgcolor: brand.cream,
        pl: '200px',
        pr: '48px',
        display: 'flex',
        alignItems: 'center',
        pb: 0,
        boxSizing: 'border-box',
      }}
    >
      <GdsStack direction="row" sx={{ alignItems: 'center', width: '100%', gap: 4 }}>
        <RouterLink to="/" aria-label="Begur Coffee LLP home" style={{ lineHeight: 0, textDecoration: 'none' }}>
          <Logo />
        </RouterLink>
        <GdsStack
          component="nav"
          aria-label="Primary"
          direction="row"
          sx={{ display: { xs: 'none', lg: 'flex' }, flex: 1, justifyContent: 'space-evenly', alignItems: 'center' }}
        >
          {navLinks.map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} />
          ))}
          <GdsBox
            sx={{ position: 'relative' }}
            onMouseEnter={() => setYieldsOpen(true)}
            onMouseLeave={() => setYieldsOpen(false)}
          >
            <GdsButton
              id="yields-button"
              aria-haspopup="menu"
              aria-expanded={yieldsOpen}
              aria-controls={yieldsOpen ? 'yields-menu' : undefined}
              onClick={() => {
                setYieldsOpen(true)
                navigate('/yields', { state: { yieldsMenu: true } })
              }}
              sx={{
                ...linkSx,
                minWidth: 0,
                minHeight: 0,
                px: '14px',
                py: '8px',
                border: 'none',
                borderRadius: 0,
                bgcolor: yieldsOpen ? brand.ink : 'transparent',
                color: yieldsOpen ? brand.cream : brand.ink,
                boxShadow: 'none',
                '&:hover, &:focus': { bgcolor: brand.ink, color: brand.cream, border: 'none' },
              }}
            >
              Yields
            </GdsButton>
            <GdsBox
              id="yields-menu"
              role="menu"
              aria-labelledby="yields-button"
              sx={{
                display: yieldsOpen ? 'block' : 'none',
                position: 'absolute',
                top: '100%',
                left: 0,
                zIndex: 20,
                pt: '8px',
              }}
            >
              <GdsBox
                sx={{
                  position: 'relative',
                  minWidth: 240,
                  py: '8px',
                  bgcolor: brand.white,
                  boxShadow: '0 10px 28px rgba(29, 57, 47, 0.16)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -6,
                    left: 24,
                    width: 12,
                    height: 12,
                    bgcolor: brand.white,
                    transform: 'rotate(45deg)',
                  },
                }}
              >
                {yieldLinks.map((link) => (
                  <GdsBox
                    key={link.to}
                    component="button"
                    role="menuitem"
                    onClick={() => {
                      setYieldsOpen(false)
                      navigate(link.to)
                    }}
                    sx={{
                      display: 'block',
                      width: '100%',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 15,
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      color: brand.ink,
                      lineHeight: 1.2,
                      py: '12px',
                      px: '18px',
                      bgcolor: brand.white,
                      '&:hover, &:focus': { bgcolor: brand.ink, color: brand.cream },
                    }}
                  >
                    {link.label}
                  </GdsBox>
                ))}
              </GdsBox>
            </GdsBox>
          </GdsBox>
          {trailingLinks.map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} />
          ))}
        </GdsStack>
        <GdsIconButton
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          sx={{ display: { lg: 'none' }, ml: 'auto', color: brand.ink }}
        >
          <MenuIcon />
        </GdsIconButton>
      </GdsStack>
      <GdsDrawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <GdsStack component="nav" aria-label="Mobile" sx={{ p: 3, gap: 2, width: 280, bgcolor: brand.white, height: '100%' }}>
          {[...navLinks, { label: 'Yields', lines: ['Yields'], to: '/yields' }, ...yieldLinks.map((link) => ({ ...link, lines: [link.label] })), ...trailingLinks].map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} />
          ))}
        </GdsStack>
      </GdsDrawer>
    </GdsBox>
  )
}
