import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand } from '@/brand.ts'
import { photos } from '@/photos.ts'
import { BodyCopy, Hero, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

export function GreenCoffeePage() {
  return (
    <SiteFrame>
      <Hero title="Green Coffee" image={photos.green} />
      <GdsStack sx={{ px: '160px', pt: '96px', pb: '88px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>Coffee Is What We Export. Hope Is What We Grow.</SectionTitle>
        <BodyCopy>
          Our green coffee Robusta beans are grown largely in Coorg, sourced for buyers who value origin, quality and traceability. Offered in their unroasted form, they provide the foundation for roasters to develop a profile suited to their own craft while preserving the distinctive character of the region.
        </BodyCopy>
        <BodyCopy>
          Export-grade Robusta sourced directly from carefully selected farms across Kodagu. Every shipment represents fairer market access, stronger rural employment and healthier forests. Kodagu’s altitude, rainfall, soils and biodiversity create ideal conditions for exceptional Robusta. Available in commercial grades and traceable specialty lots.
        </BodyCopy>
        <GdsBox sx={{ border: '1px solid', borderColor: brand.ink, width: '100%', maxWidth: 860, mt: 3, p: 3 }}>
          <GdsTypography sx={{ letterSpacing: '0.08em', fontWeight: 600 }}>Robusta specification chart</GdsTypography>
          <GdsTypography sx={{ mt: 4, letterSpacing: '0.08em' }}>To be added</GdsTypography>
        </GdsBox>
      </GdsStack>
    </SiteFrame>
  )
}
