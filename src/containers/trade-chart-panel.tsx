import { useState } from 'react'

import { OrderBook, PriceChart, RecentTrades, StatCard } from '@/components'
import {
  CANDLESTICK_DATA,
  CURRENT_PRICE,
  MARKET_STATS,
  ORDER_BOOK_ASKS,
  ORDER_BOOK_BIDS,
  RECENT_TRADES,
} from '@/data'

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
