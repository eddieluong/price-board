import { useMemo } from 'react'

import { MarketList } from '@/components'
import { TRADING_PAIRS } from '@/data'
import { useBufferedUpdates, useFavoritePairs, useMarketStream } from '@/hooks'
import { useAppDispatch, useAppSelector } from '@/store'
import { appActions } from '@/store/slices'

const DEFAULT_FAVORITE_IDS: string[] = []

export function TradeMarketsPanel() {
  const dispatch = useAppDispatch()
  const selectedPairId = useAppSelector((state) => state.app.selectedPairId)
  const { favoriteIds, toggleFavorite } = useFavoritePairs(DEFAULT_FAVORITE_IDS)

  const handleSelectPair = (id: string) => {
    dispatch(appActions.setSelectedPair(id))
  }

  // Subscribe to ticker streams for all trading pairs
  const tickerStreams = useMemo(
    () => TRADING_PAIRS.map((p) => `${p.symbol.toLowerCase()}@miniTicker`),
    [],
  )
  useMarketStream(tickerStreams)

  // Get ticker data from Redux and buffer updates to max 60fps
  const rawTickerData = useAppSelector((state) => state.ticker.data)
  const tickerData = useBufferedUpdates(rawTickerData)

  // Build pairs list from config + real-time ticker data
  const pairs = useMemo(
    () =>
      TRADING_PAIRS.map((p) => {
        const stream = `${p.symbol.toLowerCase()}@miniTicker`
        const ticker = tickerData[stream]

        return {
          ...p,
          isFavorite: favoriteIds.has(p.id),
          // Real-time data from WebSocket (or fallback to 0)
          price: ticker?.price ?? 0,
          change24h: ticker?.change24h ?? 0,
          volume24h: ticker?.volume24h ?? 0,
        }
      }),
    [favoriteIds, tickerData],
  )

  return (
    <MarketList
      pairs={pairs}
      activePairId={selectedPairId}
      onSelectPair={handleSelectPair}
      onToggleFavorite={toggleFavorite}
    />
  )
}
