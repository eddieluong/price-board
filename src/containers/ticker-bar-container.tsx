import { useMemo } from 'react'

import { TickerBar } from '@/components'
import { TRADING_PAIRS } from '@/data'
import { useAppSelector } from '@/store'
import { formatCurrency, formatVolume } from '@/utils'

export function TickerBarContainer() {
  const selectedPairId = useAppSelector((state) => state.app.selectedPairId)
  const pair =
    TRADING_PAIRS.find((p) => p.id === selectedPairId) ?? TRADING_PAIRS[0]
  const stream = `${pair.symbol.toLowerCase()}@miniTicker`
  const ticker = useAppSelector((state) => state.ticker.data[stream])

  const tickerBarProps = useMemo(() => {
    if (!ticker) {
      return {
        symbol: pair.pair,
        price: '-',
        change: 0,
        high: '-',
        low: '-',
        volume: '-',
      }
    }

    return {
      symbol: pair.pair,
      price: formatCurrency(ticker.price),
      change: ticker.change24h,
      high: formatCurrency(ticker.high24h),
      low: formatCurrency(ticker.low24h),
      volume: formatVolume(ticker.volume24h),
    }
  }, [pair.pair, ticker])

  return <TickerBar {...tickerBarProps} />
}
