import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { draft } from '@/brand.ts'
import { PhoneHeader, phoneBar } from '@/shell/phone-header.tsx'

/** Visible width. Prefer the smaller of the layout and visual viewports. */
function viewportWidth() {
  const layout = document.documentElement.clientWidth
  const visual = window.visualViewport?.width ?? layout
  return Math.min(layout, visual, window.innerWidth || layout)
}

/** A real phone (coarse touch, no hover). A resized desktop window stays the desktop layout. */
function isPhone() {
  return window.matchMedia('(hover: none) and (pointer: coarse)').matches
}

/**
 * Keeps the 1920px draft at the same proportions in any window width.
 * Desktop, including a minimized window, uses CSS zoom. A phone uses transform scale: iOS Safari
 * does not scale font-size inside a zoomed wide frame, so the menu labels
 * would draw at desktop size and land on top of each other.
 */
export function DesignScale({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(() =>
    typeof document === 'undefined' ? 1 : document.documentElement.clientWidth / draft.width,
  )
  const [narrow, setNarrow] = useState(() => (typeof window === 'undefined' ? false : isPhone()))
  const [frameHeight, setFrameHeight] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const width = viewportWidth()
      const zoom = width / draft.width || 1
      const isNarrow = isPhone()
      const ui = isNarrow ? 1 : zoom
      const chrome = isNarrow ? phoneBar : 0
      setScale(zoom)
      setNarrow(isNarrow)
      document.documentElement.style.setProperty('--begur-zoom', String(zoom))
      document.documentElement.style.setProperty('--begur-ui', String(ui))
      document.documentElement.style.setProperty('--begur-card-cols', isNarrow ? '1' : '2')
      document.documentElement.style.setProperty('--begur-card-scale', isNarrow ? String((draft.cardWidth * 2 + draft.cardGapX) / draft.cardWidth) : '1')
      document.documentElement.style.setProperty('--begur-phone-bar', `${chrome}px`)
      document.documentElement.style.setProperty('--begur-site-header', isNarrow ? 'none' : 'block')
      document.documentElement.style.setProperty('--begur-screen', `${(window.innerHeight - chrome) / zoom}px`)
      // Design px. On a phone the real bar sits outside this frame, so the in-page header is hidden.
      document.documentElement.style.setProperty('--begur-header', isNarrow ? '0px' : `${draft.header}px`)
    }
    const phone = window.matchMedia('(hover: none) and (pointer: coarse)')
    measure()
    phone.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('resize', measure)
    return () => {
      phone.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('resize', measure)
    }
  }, [])

  useLayoutEffect(() => {
    if (!narrow) return
    const frame = frameRef.current
    if (!frame) return
    const measure = () => {
      const next = frame.offsetHeight
      setFrameHeight((current) => (current === next ? current : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [narrow])

  const frame = {
    width: draft.width,
    background: '#f2efe6',
    ...(narrow
      ? {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          WebkitTextSizeAdjust: 'none',
          textSizeAdjust: 'none',
        }
      : { zoom: scale }),
  } as CSSProperties

  if (!narrow) {
    return (
      <div data-begur="" style={frame}>
        {children}
      </div>
    )
  }

  return (
    <div style={{ background: '#f2efe6' }}>
      <PhoneHeader />
      <div
        style={{
          width: '100%',
          height: frameHeight * scale,
          overflow: 'hidden',
          position: 'relative',
          background: '#f2efe6',
        }}
      >
        <div ref={frameRef} data-begur="" style={frame}>
          {children}
        </div>
      </div>
    </div>
  )
}
