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
      data-dragging={dragging}
      className="group relative flex h-full min-h-0 w-(--diagram-detail-width) flex-col bg-sidebar [--diagram-detail-width:380px] *:min-h-0 *:flex-1 data-[dragging=true]:select-none"
    >
      <div
        className="absolute inset-y-0 -left-0.75 z-5 m-0 w-1.5 cursor-col-resize touch-none border-0 bg-transparent p-0 outline-none after:absolute after:inset-y-0 after:left-0.5 after:w-0.5 after:bg-transparent hover:after:bg-primary focus-visible:after:bg-primary group-data-[dragging=true]:after:bg-primary"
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
