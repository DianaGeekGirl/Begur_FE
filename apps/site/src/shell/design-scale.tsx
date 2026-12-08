import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { draft } from '@/brand.ts'

/** Visible width. Prefer the smaller of the layout and visual viewports. */
function viewportWidth() {
  const layout = document.documentElement.clientWidth
  const visual = window.visualViewport?.width ?? layout
  return Math.min(layout, visual, window.innerWidth || layout)
}

/**
 * Keeps the 1920px draft at the same proportions in any window width.
 * At 1200px and wider the frame uses CSS zoom and the header stays a fixed
 * size. Narrower windows, including iPhone, use transform scale: iOS Safari
 * does not scale font-size inside a zoomed wide frame, so the menu labels
 * would draw at desktop size and land on top of each other.
 */
export function DesignScale({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(() =>
    typeof document === 'undefined' ? 1 : document.documentElement.clientWidth / draft.width,
  )
  const [narrow, setNarrow] = useState(() =>
    typeof document === 'undefined' ? false : document.documentElement.clientWidth < 1200,
  )
  const [frameHeight, setFrameHeight] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const width = viewportWidth()
      const zoom = width / draft.width || 1
      const isNarrow = width < 1200
      // Wide windows keep the header at a fixed size. Narrow windows scale the whole desktop design.
      const ui = isNarrow ? 1 : zoom
      setScale(zoom)
      setNarrow(isNarrow)
      document.documentElement.style.setProperty('--begur-zoom', String(zoom))
      document.documentElement.style.setProperty('--begur-ui', String(ui))
      document.documentElement.style.setProperty('--begur-screen', `${window.innerHeight / zoom}px`)
      document.documentElement.style.setProperty('--begur-header', `${draft.header / ui}px`)
    }
    measure()
    window.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('resize', measure)
    return () => {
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
  )
}
