import type { ISeriesApi, UTCTimestamp } from 'lightweight-charts'
import type { RefObject } from 'react'
import { useEffect } from 'react'

import { useAppSelector } from '@/store'

/**
 * Hook to subscribe kline data and update chart series
 * Separates business logic from presentation component
 */
export function usePriceChartData(
  stream: string,
  seriesRef: RefObject<ISeriesApi<'Candlestick'> | null>,
) {
  const klineData = useAppSelector((state) => state.kline.data[stream])

  useEffect(() => {
    if (!seriesRef.current || !klineData) return

    const { candles, current } = klineData

    const mappedCandles = candles.map((d) => ({
      time: d.time as UTCTimestamp,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }))

    if (!current) {
      seriesRef.current.setData(mappedCandles)
      return
    }

    const mappedCurrent = {
      time: current.time as UTCTimestamp,
      open: current.open,
      high: current.high,
      low: current.low,
      close: current.close,
    }

    const lastCandle = mappedCandles[mappedCandles.length - 1]

    if (lastCandle && lastCandle.time === mappedCurrent.time) {
      // Replace last candle with current (same timestamp)
      seriesRef.current.setData([...mappedCandles.slice(0, -1), mappedCurrent])
    } else {
      seriesRef.current.setData([...mappedCandles, mappedCurrent])
    }
  }, [klineData, seriesRef, stream])
}
