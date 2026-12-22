import { photos } from '@/photos.ts'
import { ComingSoonPage } from '@/pages/coming-soon-page.tsx'

export function LabPage() {
  return <ComingSoonPage title="Lab services" image={photos.lab} alt="Yields lab" caption="top" focus="center 28%" />
}
