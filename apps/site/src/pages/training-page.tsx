import { photos } from '@/photos.ts'
import { ComingSoonPage } from '@/pages/coming-soon-page.tsx'

export function TrainingPage() {
  return <ComingSoonPage title="Training" image={photos.training} alt="Yields training floor" />
}
