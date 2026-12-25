import { useEffect } from 'react'
import { createBrowserRouter, Outlet, useLocation } from 'react-router'

import { ContactPage } from '@/pages/contact-page.tsx'
import { GreenCoffeePage } from '@/pages/green-coffee-page.tsx'
import { HomePage } from '@/pages/home-page.tsx'
import { LabPage } from '@/pages/lab-page.tsx'
import { LandPage } from '@/pages/land-page.tsx'
import { LegalPage } from '@/pages/legal-page.tsx'
import { PeoplePage } from '@/pages/people-page.tsx'
import { RoastedPage } from '@/pages/roasted-page.tsx'
import { StoryPage } from '@/pages/story-page.tsx'
import { SustainabilityPage } from '@/pages/sustainability-page.tsx'
import { TrainingPage } from '@/pages/training-page.tsx'
import { YieldsPage } from '@/pages/yields-page.tsx'
import { DesignScale } from '@/shell/design-scale.tsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return <Outlet />
}

export const router = createBrowserRouter([
  {
    element: (
      <DesignScale>
        <ScrollToTop />
      </DesignScale>
    ),
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/our-story', element: <StoryPage /> },
      { path: '/the-land', element: <LandPage /> },
      { path: '/the-people', element: <PeoplePage /> },
      { path: '/green-coffee', element: <GreenCoffeePage /> },
      { path: '/yields', element: <YieldsPage /> },
      { path: '/yields/roasted-coffee', element: <RoastedPage /> },
      { path: '/yields/training', element: <TrainingPage /> },
      { path: '/yields/lab-services', element: <LabPage /> },
      { path: '/sustainability', element: <SustainabilityPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/shipping', element: <LegalPage page="shipping" /> },
      { path: '/terms', element: <LegalPage page="terms" /> },
      { path: '/privacy', element: <LegalPage page="privacy" /> },
    ],
  },
])
