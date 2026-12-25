import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, navLinks, trailingLinks, yieldLinks } from '@/brand.ts'
import { Logo } from '@/shell/logo.tsx'

const navFont = {
  fontFamily: brand.gothamBold,
  fontWeight: 700,
} as const

function linkSx(tall: boolean) {
  return {
    color: brand.ink,
    ...navFont,
    fontSize: tall ? 'calc(19px / var(--begur-ui, var(--begur-zoom, 1)))' : '16px',
    letterSpacing: tall ? '0.1em' : '0.04em',
    lineHeight: tall ? 1.1 : 1.1,
    textAlign: 'center' as const,
    textTransform: 'uppercase' as const,
    textDecoration: 'none',
    whiteSpace: 'nowrap' as const,
    flexShrink: 0,
  }
}

/** Ink boxes on the cropped 1923×168 header, as percentages of that image. */
const hitAt = {
  '/our-story': { left: '23.297%', top: '39.286%', width: '3.692%', height: '21.429%' },
  '/the-land': { left: '33.905%', top: '39.286%', width: '3.120%', height: '21.429%' },
  '/the-people': { left: '43.578%', top: '39.286%', width: '4.420%', height: '21.429%' },
  '/green-coffee': { left: '53.822%', top: '39.286%', width: '4.524%', height: '21.429%' },
  '/yields': { left: '64.379%', top: '39.286%', width: '4.108%', height: '21.429%' },
  '/sustainability': { left: '72.335%', top: '39.286%', width: '9.673%', height: '21.429%' },
  '/contact': { left: '85.803%', top: '39.286%', width: '5.460%', height: '21.429%' },
} as const

const titleType = {
  fontFamily: brand.gothamBold,
  fontWeight: 700,
  fontSize: 19,
  lineHeight: '22px',
  letterSpacing: '0.04em',
  textTransform: 'uppercase' as const,
  textAlign: 'center' as const,
}

function HeaderTitleLink({ to, label, lines }: { to: keyof typeof hitAt; label: string; lines: readonly string[] }) {
  const place = hitAt[to]
  return (
    <Box
      component={RouterLink}
      to={to}
      aria-label={label}
      className="begur-nav"
      sx={{
        position: 'absolute',
        left: place.left,
        top: place.top,
        width: place.width,
        height: place.height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textDecoration: 'none',
        cursor: 'pointer',
        ...titleType,
        color: 'transparent',
        '&:hover, &:focus-visible': { bgcolor: brand.blush, color: brand.ink },
      }}
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </Box>
  )
}

function NavLink({ label, lines, to, tall = false }: { label: string; lines: readonly string[]; to: string; tall?: boolean }) {
  return (
    <RouterLink to={to} aria-label={label} style={{ textDecoration: 'none' }}>
      <Typography
        className="begur-nav"
        sx={{
          ...linkSx(tall),
          px: '10px',
          py: '4px',
          '&:hover, &:focus-visible': { bgcolor: brand.blush },
        }}
      >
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

  if (!tall) {
    const hit = {
      position: 'absolute' as const,
      display: 'block',
      overflow: 'hidden',
      color: 'transparent',
      textDecoration: 'none',
    }
    return (
      <Box component="header" sx={{ position: 'relative', zIndex: 30, display: 'var(--begur-site-header, block)', bgcolor: brand.cream, lineHeight: 0 }}>
        <img src="/header-72.png?v=4" alt="" width={1923} height={168} style={{ width: '100%', height: 'auto', display: 'block' }} />
        <RouterLink
          to="/"
          aria-label="Begur Coffee LLP home"
          style={{ ...hit, left: '11.440%', top: '13.095%', width: '6.812%', height: '73.810%', zIndex: 2, cursor: 'pointer' }}
        />
        <Stack component="nav" aria-label="Primary" sx={{ position: 'absolute', inset: 0, display: 'block' }}>
          {navLinks.map((link) => (
            <HeaderTitleLink key={link.to} to={link.to} label={link.label} lines={link.lines} />
          ))}
          <Box
            sx={{ position: 'absolute', ...hitAt['/yields'] }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setYieldsOpen(true)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setYieldsOpen(false)
            }}
          >
            <Box
              component="button"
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
                position: 'absolute',
                inset: 0,
                m: 0,
                p: 0,
                border: 'none',
                bgcolor: 'transparent',
                cursor: 'pointer',
                ...titleType,
                color: 'transparent',
                '&:hover, &:focus-visible': { bgcolor: brand.blush, color: brand.ink },
              }}
            >
              Yields
            </Box>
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
            <HeaderTitleLink key={link.to} to={link.to} label={link.label} lines={link.lines} />
          ))}
        </Stack>
      </Box>
    )
  }

  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        zIndex: 30,
        height: draft.homeHeader,
        bgcolor: brand.cream,
        display: 'var(--begur-site-header, flex)',
        alignItems: 'center',
        pb: 0,
        boxSizing: 'border-box',
      }}
    >
      <Stack direction="row" sx={{ alignItems: 'center', width: '100%', gap: 3 }}>
        <RouterLink to="/" aria-label="Begur Coffee LLP home" style={{ lineHeight: 0, textDecoration: 'none', flexShrink: 0 }}>
          <Logo height={148} />
        </RouterLink>
        <Stack
          component="nav"
          aria-label="Primary"
          direction="row"
          sx={{ display: 'flex', flex: 1, flexWrap: 'nowrap', justifyContent: 'space-evenly', alignItems: 'center' }}
        >
          {navLinks.map((link) => (
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} tall />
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
            <Box
              component="button"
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
                ...linkSx(true),
                display: 'block',
                m: 0,
                p: 0,
                border: 'none',
                borderRadius: 0,
                bgcolor: 'transparent',
                color: brand.ink,
                cursor: 'pointer',
                boxShadow: 'none',
                px: '10px',
                py: '4px',
                '&:hover, &:focus-visible': { bgcolor: brand.blush },
              }}
            >
              Yields
            </Box>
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
            <NavLink key={link.to} label={link.label} lines={link.lines} to={link.to} tall />
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}
