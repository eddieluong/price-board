import { useEffect, useMemo, useState } from 'react'

import {
  OrderBookContainer,
  PriceChartContainer,
  RecentTradesContainer,
  TradeStatsContainer,
} from '@/containers'
import { TRADING_PAIRS } from '@/data'
import { useMarketStream } from '@/hooks'
import { useAppDispatch, useAppSelector } from '@/store'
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

  const selectedPairId = useAppSelector((state) => state.app.selectedPairId)
  const pair =
    TRADING_PAIRS.find((p) => p.id === selectedPairId) ?? TRADING_PAIRS[0]
  const symbol = pair.symbol.toLowerCase()

  const config = TIMEFRAME_CONFIG[timeframe]
  const klineStream = `${symbol}@kline_${config.interval}`

  const baseStreams = useMemo(
    () => [`${symbol}@trade`, `${symbol}@depth`, `${symbol}@miniTicker`],
    [symbol],
  )
  const klineStreams = useMemo(() => [klineStream], [klineStream])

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
      <TradeStatsContainer symbol={symbol} />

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
