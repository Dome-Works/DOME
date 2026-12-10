import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'

const DEFAULT_WIDTH = 380
const MIN_WIDTH = 280
const MAX_WIDTH = 640
const MIN_MAIN_WIDTH = 320
const KEY_STEP = 16

export function ResizableSidePanel({
  label,
  children,
}: Readonly<{ label: string; children: ReactNode }>) {
  const rootRef = useRef<HTMLElement>(null)
  const dragRef = useRef<{ startX: number; startWidth: number } | null>(null)
  const [width, setWidth] = useState(DEFAULT_WIDTH)
  const [maxWidth, setMaxWidth] = useState(MAX_WIDTH)
  const [dragging, setDragging] = useState(false)

  const getMax = useCallback(() => {
    const parentWidth = rootRef.current?.parentElement?.clientWidth ?? Infinity
    return Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, parentWidth - MIN_MAIN_WIDTH))
  }, [])

  const clamp = useCallback(
    (value: number) => Math.min(getMax(), Math.max(MIN_WIDTH, value)),
    [getMax],
  )

  useEffect(() => {
    const onResize = () => {
      setMaxWidth(getMax())
      setWidth((current) => clamp(current))
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [clamp, getMax])

  useEffect(() => {
    rootRef.current?.style.setProperty('--diagram-detail-width', `${width}px`)
  }, [width])

  const update = (value: number) => {
    setMaxWidth(getMax())
    setWidth(clamp(value))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = { startX: event.clientX, startWidth: width }
    setDragging(true)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (drag) update(drag.startWidth + (drag.startX - event.clientX))
  }

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = null
    setDragging(false)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      update(width + KEY_STEP)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      update(width - KEY_STEP)
    }
  }

  return (
    <aside
      ref={rootRef}
      aria-label={label}
      className={dragging ? 'resizable-side-panel resizable-side-panel-dragging' : 'resizable-side-panel'}
    >
      <div
        className="resizable-side-panel-handle"
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panel"
        aria-valuemin={MIN_WIDTH}
        aria-valuemax={maxWidth}
        aria-valuenow={width}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
      />
      {children}
    </aside>
  )
}
