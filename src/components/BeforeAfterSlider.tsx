import { useCallback, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeAlt?: string
  afterAlt?: string
  label?: string
}

const STEP = 5
const MIN = 0
const MAX = 100

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/**
 * Vertical before/after comparison. AFTER sits as the base layer; BEFORE is
 * clipped to reveal only its top `percentage`% — dragging the handle up
 * shrinks that clipped area and reveals more of AFTER underneath.
 */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before',
  afterAlt = 'After',
  label = 'Before and after comparison',
}: BeforeAfterSliderProps) {
  const [percentage, setPercentage] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  const updateFromClientY = useCallback((clientY: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relativeY = clientY - rect.top
    const next = clamp((relativeY / rect.height) * 100, MIN, MAX)
    setPercentage(next)
  }, [])

  function handlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    e.preventDefault()
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    draggingRef.current = true
    updateFromClientY(e.clientY)
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return
    updateFromClientY(e.clientY)
  }

  function handlePointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = false
    if ((e.target as HTMLElement).hasPointerCapture?.(e.pointerId)) {
      ;(e.target as HTMLElement).releasePointerCapture(e.pointerId)
    }
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setPercentage((p) => clamp(p - STEP, MIN, MAX))
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      setPercentage((p) => clamp(p + STEP, MIN, MAX))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPercentage(MIN)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPercentage(MAX)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none overflow-hidden bg-dark"
    >
      {/* Base layer — AFTER, always fully shown */}
      <img
        src={afterImage}
        alt={afterAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Top layer — BEFORE, clipped to its top `percentage`% */}
      <img
        src={beforeImage}
        alt={beforeAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ clipPath: `inset(0 0 ${100 - percentage}% 0)` }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Small corner labels */}
      <span className="pointer-events-none absolute left-3 top-3 bg-dark/70 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-text/90">
        Before
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 bg-dark/70 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-text/90">
        After
      </span>

      {/* Draggable strip: divider + handle, larger invisible hit area for touch */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={Math.round(percentage)}
        aria-orientation="vertical"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ top: `${percentage}%` }}
        className="absolute inset-x-0 -mt-6 flex h-12 cursor-grab touch-none items-center justify-center active:cursor-grabbing focus-visible:outline-none"
      >
        {/* Visual divider line */}
        <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)]" />

        {/* Circular handle */}
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-dark shadow-lg sm:h-12 sm:w-12">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5 text-white"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M8 8l4-4 4 4M8 16l4 4 4-4" />
          </svg>
        </span>
      </div>
    </div>
  )
}
