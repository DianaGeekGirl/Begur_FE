import { useEffect } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, openingHeight } from '@/brand.ts'
import { photos } from '@/photos.ts'
import { Hero, SiteFrame } from '@/shell/site-frame.tsx'

const groups = [
  [
    'Our green coffee Robusta beans grown largely in Coorg, sourced for buyers who value origin,',
    'quality and traceability. Offered in their unroasted form, they provide the foundation for roasters to',
    'develop a profile suited to their own craft while preserving the distinctive character of the region.',
  ],
  [
    'Export-grade Robusta sourced directly from carefully selected farms across Kodagu.',
    'Every shipment represents fairer market access, stronger rural employment and healthier forests.',
  ],
  [
    'Kodagu’s altitude, rainfall, soils and biodiversity create ideal conditions for exceptional Robusta.',
    'Available in commercial grades and traceable specialty lots.',
  ],
] as const

export function GreenCoffeePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteFrame>
      <Hero
        title="Green Coffee"
        image={photos.green}
        height={`calc(${openingHeight} - 250px)`}
        plate
        plateSize={{ width: 824, height: 236 }}
      />
      <Stack sx={{ alignItems: 'center', pt: '80px', pb: '120px' }}>
        <Typography
          component="h2"
          className="begur-serif"
          sx={{ fontSize: 48, lineHeight: '57px', color: brand.coral, textAlign: 'center' }}
        >
          Coffee is what we Export
          <br />
          Hope is what we Grow
        </Typography>
        {groups.map((lines, index) => (
          <Box key={lines[0]} sx={{ textAlign: 'center', mt: index === 0 ? '56px' : '38px' }}>
            {lines.map((line) => (
              <Typography
                key={line}
                className="begur-section-copy"
                sx={{ display: 'block', fontSize: 21, lineHeight: '38px', color: brand.ink }}
              >
                {line}
              </Typography>
            ))}
          </Box>
        ))}
        <Typography
          component="h2"
          className="begur-serif"
          sx={{ mt: '174px', fontSize: 48, lineHeight: '57px', color: brand.coral, textAlign: 'center' }}
        >
          Our Certifications
        </Typography>
        <Box
          component="img"
          src="/photos/green-certifications.png?v=2"
          alt="EUDR, Rainforest Alliance, 4C, and India Organic certifications"
          sx={{ mt: '-40px', width: 1380, height: 'auto', display: 'block' }}
        />
      </Stack>
    </SiteFrame>
  )
}
