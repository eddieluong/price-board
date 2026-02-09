import { useEffect, useMemo, useState } from 'react'

import { StatCard } from '@/components'
import {
  OrderBookContainer,
  PriceChartContainer,
  RecentTradesContainer,
} from '@/containers'
import { MARKET_STATS } from '@/data'
import { useMarketStream } from '@/hooks'
import { useAppDispatch } from '@/store'
import { klineActions } from '@/store/slices'
import type { Timeframe } from '@/types'

const TIMEFRAME_CONFIG: Record<Timeframe, { interval: string; limit: number }> =
  {
    '1H': { interval: '1m', limit: 60 },
    '4H': { interval: '5m', limit: 48 },
    '1D': { interval: '15m', limit: 96 },
    '1W': { interval: '1h', limit: 168 },
    '1M': { interval: '4h', limit: 180 },
    '3M': { interval: '1d', limit: 90 },
    '1Y': { interval: '1d', limit: 365 },
  }

export function TradeChartPanel() {
  const [timeframe, setTimeframe] = useState<Timeframe>('1D')
  const dispatch = useAppDispatch()

  const symbol = 'btcusdt'
  const config = TIMEFRAME_CONFIG[timeframe]
  const klineStream = `${symbol}@kline_${config.interval}`

  console.log('TradeChartPanel config:', config)

  const baseStreams = useMemo(
    () => [`${symbol}@trade`, `${symbol}@depth`],
    [symbol],
  )
  const klineStreams = useMemo(() => [klineStream], [klineStream])
  console.log('TradeChartPanel render')

  useMarketStream(baseStreams)
  useMarketStream(klineStreams)

  useEffect(() => {
    dispatch(
      klineActions.fetchHistory({
        symbol: symbol.toUpperCase(),
        interval: config.interval,
        limit: config.limit,
        stream: klineStream,
      }),
    )
  }, [dispatch, symbol, config.interval, config.limit, klineStream])

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {MARKET_STATS.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
          />
        ))}
      </div>

      <div className="min-h-112">
        <PriceChartContainer
          symbol={symbol}
          interval={config.interval}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <OrderBookContainer symbol={symbol} />
        <RecentTradesContainer symbol={symbol} />
      </div>
    </div>
  )
}
