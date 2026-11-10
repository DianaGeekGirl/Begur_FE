import { GdsStack } from '@granicus/gds-core/GdsStack'

import { BodyCopy, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const pages = {
  shipping: {
    title: 'Shipping',
    copy: 'Begur ships green and roasted coffee from Kodagu. Delivery terms for a specific lot are confirmed when you request samples or place an order.',
  },
  terms: {
    title: 'Terms & Conditions',
    copy: 'Using this site and buying Begur coffee is subject to the terms agreed with Begur Coffee LLP at the time of sale.',
  },
  privacy: {
    title: 'Privacy',
    copy: 'Messages sent through Partner With Us are used only to reply to you. Begur does not sell your details.',
  },
} as const

export function LegalPage({ page }: { page: keyof typeof pages }) {
  const content = pages[page]
  return (
    <SiteFrame pinFooter>
      <GdsStack sx={{ px: '160px', pt: '96px', pb: '120px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>{content.title}</SectionTitle>
        <BodyCopy>{content.copy}</BodyCopy>
      </GdsStack>
    </SiteFrame>
  )
}
