import {
  TradeChartPanel,
  TradeMarketsPanel,
  TradeOrderPanel,
} from '@/containers'

export function TradePage() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_300px] xl:grid-cols-[310px_1fr_300px]">
      <div className="sticky top-[calc(var(--header-h)+1rem)] hidden h-[calc(100dvh-var(--header-h)-2rem)] xl:block">
        <TradeMarketsPanel />
      </div>

      <div className="min-w-0">
        <TradeChartPanel />
      </div>

      <div className="sticky top-[calc(var(--header-h)+1rem)] h-[calc(100dvh-var(--header-h)-2rem)] overflow-y-auto">
        <TradeOrderPanel />
      </div>
    </div>
  )
}
