import { useMemo } from 'react'

import { StatCard } from '@/components'
import { useAppSelector } from '@/store'
import { formatLargeNumber } from '@/utils'

interface TradeStatsContainerProps {
  symbol: string
}

interface Stat {
  label: string
  value: string
  change?: number
}

// Circulating supply (approximate, for market cap calculation)
const CIRCULATING_SUPPLY: Record<string, number> = {
  btcusdt: 19_500_000,
  ethusdt: 120_000_000,
  bnbusdt: 157_000_000,
  solusdt: 400_000_000,
  adausdt: 35_000_000_000,
  xrpusdt: 53_000_000_000,
}

const BTC_DOMINANCE = 52.4
const BTC_DOMINANCE_CHANGE = 0.58

const EMPTY_STATS: Stat[] = [
  { label: 'Market Cap', value: '-' },
  { label: '24h Volume', value: '-' },
  { label: 'Supply', value: '-' },
  { label: 'Dominance', value: '-' },
]

export function TradeStatsContainer({ symbol }: TradeStatsContainerProps) {
  const tickerStream = `${symbol}@miniTicker`
  const ticker = useAppSelector((state) => state.ticker.data[tickerStream])

  const stats = useMemo(() => {
    if (!ticker) return EMPTY_STATS

    const supply = CIRCULATING_SUPPLY[symbol] ?? 0
    const marketCap = ticker.price * supply
    const isBTC = symbol === 'btcusdt'

    const baseStats: Stat[] = [
      {
        label: 'Market Cap',
        value: formatLargeNumber(marketCap),
        change: ticker.change24h,
      },
      { label: '24h Volume', value: formatLargeNumber(ticker.volume24h) },
      {
        label: 'Supply',
        value: formatLargeNumber(supply, { prefix: '' }),
      },
    ]

    const fourthStat: Stat = isBTC
      ? {
          label: 'Dominance',
          value: `${BTC_DOMINANCE}%`,
          change: BTC_DOMINANCE_CHANGE,
        }
      : { label: 'Price', value: `$${ticker.price.toLocaleString()}` }

    return [...baseStats, fourthStat]
  }, [ticker, symbol])

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          change={stat.change}
        />
      ))}
    </div>
  )
}
