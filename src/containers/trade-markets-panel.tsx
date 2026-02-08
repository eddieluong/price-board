import { MarketList } from '@/components/market-list'
import { MARKET_PAIRS } from '@/data/mock-trade'
import { useFavoritePairs } from '@/hooks/use-favorite-pairs'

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

  const pairs = MARKET_PAIRS.map((p) => ({
    ...p,
    isFavorite: favoriteIds.has(p.id),
  }))

  return (
    <MarketList
      pairs={pairs}
      activePairId={selectedPairId}
      onSelectPair={onSelectPair}
      onToggleFavorite={toggleFavorite}
    />
  )
}
