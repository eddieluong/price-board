import { useState } from 'react'

import { OrderBook } from '@/components/order-book'
import { PriceChart } from '@/components/price-chart'
import { RecentTrades } from '@/components/recent-trades'
import { StatCard } from '@/components/stat-card'
import {
  CANDLESTICK_DATA,
  CURRENT_PRICE,
  MARKET_STATS,
  ORDER_BOOK_ASKS,
  ORDER_BOOK_BIDS,
  RECENT_TRADES,
} from '@/data/mock-trade'

export function TradeChartPanel() {
  const [timeframe, setTimeframe] = useState('1H')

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

      <PriceChart
        data={CANDLESTICK_DATA}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
      />

      <div className="grid h-96 grid-cols-1 gap-4 lg:grid-cols-2">
        <OrderBook
          asks={ORDER_BOOK_ASKS}
          bids={ORDER_BOOK_BIDS}
          currentPrice={CURRENT_PRICE}
        />
        <RecentTrades trades={RECENT_TRADES} />
      </div>
    </div>
  )
}
