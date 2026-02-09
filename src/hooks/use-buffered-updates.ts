import { useEffect, useRef, useState } from 'react'

/**
 * Performance optimization hook for realtime updates using requestAnimationFrame
 *
 * Pattern:
 * 1. Redux/props update → buffer in ref (no render trigger)
 * 2. Schedule rAF if not already pending
 * 3. rAF callback → flush buffer → setState (once per frame)
 *
 * Result: Even if Redux updates 100 times/s, UI renders max 60fps
 */
export function useBufferedUpdates<T>(
  sourceData: T,
  equals?: (a: T, b: T) => boolean,
) {
  const [displayData, setDisplayData] = useState<T>(sourceData)

  const bufferRef = useRef<{
    data: T
    pending: boolean
    rafId: number | null
  }>({
    data: sourceData,
    pending: false,
    rafId: null,
  })

  useEffect(() => {
    bufferRef.current.data = sourceData

    // Only schedule rAF if no pending frame
    if (!bufferRef.current.pending) {
      bufferRef.current.pending = true
      bufferRef.current.rafId = requestAnimationFrame(() => {
        const newData = bufferRef.current.data

        // Only update if data actually changed
        setDisplayData((prev) => {
          if (equals && equals(prev, newData)) {
            return prev
          }
          return newData
        })

        bufferRef.current.pending = false
      })
    }
  }, [sourceData, equals])

  useEffect(() => {
    const buffer = bufferRef.current
    return () => {
      if (buffer.rafId !== null) {
        cancelAnimationFrame(buffer.rafId)
      }
    }
  }, [])

  return displayData
}
