import { useLayoutEffect, useState, type CSSProperties, type ReactNode } from 'react'

import { draft } from '@/brand.ts'

/** Keeps the 1920px draft at the same proportions in any window width. */
export function DesignScale({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(() =>
    typeof document === 'undefined' ? 1 : document.documentElement.clientWidth / draft.width,
  )

  useLayoutEffect(() => {
    const measure = () => setScale(document.documentElement.clientWidth / draft.width)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const frame = {
    width: draft.width,
    zoom: scale,
    background: '#ffffff',
  } as CSSProperties

  return (
    <div data-begur="" style={frame}>
      {children}
    </div>
  )
}
