import { useEffect, useRef, useState } from 'react'

const getFpsColor = (fps: number) => {
  if (fps >= 55) return 'text-success'
  if (fps >= 30) return 'text-warning'
  return 'text-danger'
}

export function FpsCounter() {
  const [fps, setFps] = useState(0)
  const frameCountRef = useRef(0)
  const lastTimeRef = useRef(0)
  const rafIdRef = useRef<number | null>(null)

  useEffect(() => {
    lastTimeRef.current = performance.now()

    const measureFps = () => {
      frameCountRef.current += 1
      const now = performance.now()
      const delta = now - lastTimeRef.current

      // Update FPS every second
      if (delta >= 1000) {
        const currentFps = Math.round((frameCountRef.current * 1000) / delta)
        setFps(currentFps)
        frameCountRef.current = 0
        lastTimeRef.current = now
      }

      rafIdRef.current = requestAnimationFrame(measureFps)
    }

    rafIdRef.current = requestAnimationFrame(measureFps)

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [])

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-50 rounded-md bg-background/80 px-3 py-2 font-mono text-sm backdrop-blur-sm">
      <span className="text-muted-foreground">FPS: </span>
      <span className={getFpsColor(fps)}>{fps}</span>
    </div>
  )
}
