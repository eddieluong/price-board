import { useMemo, useState } from 'react'

import {
  TradeChartPanel,
  TradeMarketsPanel,
  TradeOrderPanel,
} from '@/containers'
import { TRADING_PAIRS } from '@/data'
import { useAppSelector } from '@/store'

export function TradePage() {
  const [selectedPairId, setSelectedPairId] = useState('btc-usdt')

  const tickerData = useAppSelector((state) => state.ticker.data)

  const activePair = useMemo(() => {
    const pair =
      TRADING_PAIRS.find((p) => p.id === selectedPairId) ?? TRADING_PAIRS[0]
    const stream = `${pair.symbol.toLowerCase()}@miniTicker`
    const ticker = tickerData[stream]

    return {
      ...pair,
      isFavorite: false,
      price: ticker?.price ?? 0,
      change24h: ticker?.change24h ?? 0,
      volume24h: ticker?.volume24h ?? 0,
    }
  }, [selectedPairId, tickerData])

  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_300px] xl:grid-cols-[310px_1fr_300px]">
      <div className="sticky top-[calc(var(--header-h)+1rem)] hidden h-[calc(100dvh-var(--header-h)-2rem)] xl:block">
        <TradeMarketsPanel
          selectedPairId={selectedPairId}
          onSelectPair={setSelectedPairId}
        />
      </div>

      <div className="min-w-0">
        <TradeChartPanel />
      </div>

      <div className="sticky top-[calc(var(--header-h)+1rem)] h-[calc(100dvh-var(--header-h)-2rem)] overflow-y-auto">
        <TradeOrderPanel activePair={activePair} />
      </div>
    </div>
  )
}
