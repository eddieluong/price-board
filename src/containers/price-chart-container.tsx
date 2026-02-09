import { lazy, Suspense } from 'react'

import { Spinner } from '@/components'
import type { Timeframe } from '@/types'

const PriceChart = lazy(() => import('@/components/price-chart'))

interface PriceChartContainerProps {
  symbol: string
  interval: string
  timeframe: Timeframe
  onTimeframeChange: (tf: Timeframe) => void
}

export function PriceChartContainer({
  symbol,
  interval,
  timeframe,
  onTimeframeChange,
}: PriceChartContainerProps) {
  const klineStream = `${symbol}@kline_${interval}`

  return (
    <Suspense fallback={<Spinner className="min-h-112" />}>
      <PriceChart
        stream={klineStream}
        timeframe={timeframe}
        onTimeframeChange={onTimeframeChange}
      />
    </Suspense>
  )
}
