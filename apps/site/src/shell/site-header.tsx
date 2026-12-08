import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, navLinks, trailingLinks, yieldLinks } from '@/brand.ts'
import { Logo } from '@/shell/logo.tsx'

const navFont = {
  fontFamily: brand.gothamBold,
  fontWeight: 700,
} as const

const linkSx = {
  color: brand.ink,
  ...navFont,
  fontSize: 'calc(19px / var(--begur-ui, var(--begur-zoom, 1)))',
  letterSpacing: '0.1em',
  lineHeight: 1.1,
  textAlign: 'center',
  textTransform: 'uppercase',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  flexShrink: 0,
} as const

function NavLink({ label, lines, to }: { label: string; lines: readonly string[]; to: string }) {
  return (
    <RouterLink to={to} aria-label={label} style={{ textDecoration: 'none' }}>
      <Typography className="begur-nav" sx={linkSx}>
        {lines.map((line) => (
          <span key={line} style={{ display: 'block', ...navFont }}>
            {line}
          </span>
        ))}
      </Typography>
    </RouterLink>
  )
}

function yieldsMenuRequested(state: unknown) {
  return Boolean(state && typeof state === 'object' && 'yieldsMenu' in state && (state as { yieldsMenu?: boolean }).yieldsMenu)
}

const menuWidth = 280

function YieldsMenuItems({
  activeIndex,
  onActive,
  onChoose,
}: {
  activeIndex: number
  onActive: (index: number) => void
  onChoose: (to: string) => void
}) {
  return yieldLinks.map((link, index) => {
    const highlighted = activeIndex === index
    return (
      <Box
        key={link.to}
        component="button"
        role="menuitem"
        onPointerEnter={() => onActive(index)}
        onPointerLeave={() => onActive(-1)}
        onClick={() => onChoose(link.to)}
        sx={{
          display: 'block',
          width: '100%',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: brand.gothamBold,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: brand.ink,
          lineHeight: 1.35,
          py: '8px',
          px: '22px',
          bgcolor: highlighted ? brand.blush : 'transparent',
          '&:hover, &:focus-visible, &:active': { bgcolor: brand.blush, color: brand.ink },
        }}
      >
        {link.label}
      </Box>
    )
  })
}

export function SiteHeader({ tall = false }: { tall?: boolean }) {
  const location = useLocation()
  const [yieldsOpen, setYieldsOpen] = useState(() => yieldsMenuRequested(location.state))
  const [activeIndex, setActiveIndex] = useState(-1)
  const navigate = useNavigate()

  useEffect(() => {
    if (!yieldsOpen) setActiveIndex(-1)
  }, [yieldsOpen])

  const chooseYield = (to: string) => {
    setYieldsOpen(false)
    navigate(to)
  }

  const menuItems = (
    <YieldsMenuItems activeIndex={activeIndex} onActive={setActiveIndex} onChoose={chooseYield} />
  )

  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        zIndex: 30,
        height: tall ? draft.homeHeader : 'var(--begur-header, 168px)',
        bgcolor: brand.cream,
        pl: 3,
        pr: 4,
        display: 'flex',
        alignItems: 'center',
        pb: 0,
        boxSizing: 'border-box',
      }}
    >
      <Stack direction="row" sx={{ alignItems: 'center', width: '100%', gap: 3 }}>
        <RouterLink to="/" aria-label="Begur Coffee LLP home" style={{ lineHeight: 0, textDecoration: 'none', flexShrink: 0 }}>
          <Logo height={tall ? 148 : 120} lockToScreen={!tall} />
        </RouterLink>
        <Stack
          component="nav"
          aria-label="Primary"
          direction="row"
          sx={{ display: 'flex', flex: 1, flexWrap: 'nowrap', justifyContent: 'space-evenly', alignItems: 'center' }}
        >
          {navLinks.map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} />
          ))}
          <Box
            sx={{ position: 'relative' }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setYieldsOpen(true)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setYieldsOpen(false)
            }}
          >
            <Button
              id="yields-button"
              aria-haspopup="menu"
              aria-expanded={yieldsOpen}
              aria-controls={yieldsOpen ? 'yields-menu' : undefined}
              onClick={() => {
                const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
                if (canHover) {
                  setYieldsOpen(true)
                  navigate('/yields', { state: { yieldsMenu: true } })
                  return
                }
                setYieldsOpen((open) => !open)
              }}
              sx={{
                ...linkSx,
                minWidth: 0,
                minHeight: 0,
                px: '14px',
                py: '8px',
                border: 'none',
                borderRadius: 0,
                bgcolor: 'transparent',
                color: brand.ink,
                boxShadow: 'none',
                '&:hover, &:focus': { bgcolor: 'transparent', color: brand.ink, border: 'none' },
              }}
            >
              Yields
            </Button>
            <Box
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
              <Box sx={{ minWidth: menuWidth, py: '18px', bgcolor: brand.blushTint }}>{menuItems}</Box>
            </Box>
          </Box>
          {trailingLinks.map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} />
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}
