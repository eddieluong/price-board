import { lazy, Suspense, useMemo } from 'react'

import { Spinner } from '@/components'
import { useAppSelector } from '@/store'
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
  const klineData = useAppSelector((state) => state.kline.data[klineStream])
  const data = useMemo(() => klineData ?? [], [klineData])

  return (
    <Suspense fallback={<Spinner className="min-h-112" />}>
      <PriceChart
        data={data}
        timeframe={timeframe}
        onTimeframeChange={onTimeframeChange}
      />
    </Suspense>
  )
}
