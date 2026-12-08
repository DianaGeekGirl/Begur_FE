import { Link as RouterLink } from 'react-router'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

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
    <Box
      component="footer"
      sx={{
        height: draft.footer,
        boxSizing: 'border-box',
        bgcolor: brand.footer,
        px: '48px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Stack direction="row" sx={{ width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={footerLink}>Copyright Begur 2026</Typography>
        <Stack direction="row" sx={{ gap: '18px', alignItems: 'center' }}>
          <RouterLink to="/shipping" style={{ textDecoration: 'none' }}>
            <Typography sx={footerLink}>Shipping</Typography>
          </RouterLink>
          <Typography sx={footerLink}>|</Typography>
          <RouterLink to="/terms" style={{ textDecoration: 'none' }}>
            <Typography sx={footerLink}>Terms & Conditions</Typography>
          </RouterLink>
          <Typography sx={footerLink}>|</Typography>
          <RouterLink to="/privacy" style={{ textDecoration: 'none' }}>
            <Typography sx={footerLink}>Privacy</Typography>
          </RouterLink>
        </Stack>
      </Stack>
    </Box>
  )
}
