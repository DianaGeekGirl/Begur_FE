import { Link as RouterLink } from 'react-router'
import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'

const footerLink = {
  color: brand.ink,
  fontFamily: brand.sans,
  fontSize: draft.footerType,
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  textDecoration: 'none',
} as const

export function SiteFooter() {
  return (
    <GdsBox
      component="footer"
      sx={{
        height: draft.footer,
        boxSizing: 'border-box',
        bgcolor: brand.white,
        px: '48px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <GdsStack direction="row" sx={{ width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
        <GdsTypography sx={footerLink}>Copyright Begur 2026</GdsTypography>
        <GdsStack direction="row" sx={{ gap: '18px', alignItems: 'center' }}>
          <RouterLink to="/shipping" style={{ textDecoration: 'none' }}>
            <GdsTypography sx={footerLink}>Shipping</GdsTypography>
          </RouterLink>
          <GdsTypography sx={footerLink}>|</GdsTypography>
          <RouterLink to="/terms" style={{ textDecoration: 'none' }}>
            <GdsTypography sx={footerLink}>Terms & Conditions</GdsTypography>
          </RouterLink>
          <GdsTypography sx={footerLink}>|</GdsTypography>
          <RouterLink to="/privacy" style={{ textDecoration: 'none' }}>
            <GdsTypography sx={footerLink}>Privacy</GdsTypography>
          </RouterLink>
        </GdsStack>
      </GdsStack>
    </GdsBox>
  )
}
