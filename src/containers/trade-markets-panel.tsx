import { useMemo } from 'react'

import { MarketList } from '@/components'
import { MARKET_PAIRS } from '@/data'
import { useFavoritePairs } from '@/hooks'

const DEFAULT_FAVORITE_IDS = MARKET_PAIRS.filter((p) => p.isFavorite).map(
  (p) => p.id,
)

interface TradeMarketsPanelProps {
  selectedPairId: string
  onSelectPair: (id: string) => void
}

export function TradeMarketsPanel({
  selectedPairId,
  onSelectPair,
}: TradeMarketsPanelProps) {
  const { favoriteIds, toggleFavorite } = useFavoritePairs(DEFAULT_FAVORITE_IDS)

  const pairs = useMemo(
    () =>
      MARKET_PAIRS.map((p) => ({
        ...p,
        isFavorite: favoriteIds.has(p.id),
      })),
    [favoriteIds],
  )

  return (
    <MarketList
      pairs={pairs}
      activePairId={selectedPairId}
      onSelectPair={onSelectPair}
      onToggleFavorite={toggleFavorite}
    />
  )
}
