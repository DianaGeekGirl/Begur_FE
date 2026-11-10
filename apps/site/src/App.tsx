import { RouterProvider } from 'react-router'

import { router } from '@/routes/router.tsx'
import { DesignScale } from '@/shell/design-scale.tsx'

export function App() {
  return (
    <DesignScale>
      <RouterProvider router={router} />
    </DesignScale>
  )
}
