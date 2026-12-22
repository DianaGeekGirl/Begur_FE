import { photos } from '@/photos.ts'
import { ComingSoonPage } from '@/pages/coming-soon-page.tsx'

export function RoastedPage() {
  return <ComingSoonPage title="Roasted Coffee" image={photos.roasted} alt="Roasted coffee beans" focus="center 72%" />
}
