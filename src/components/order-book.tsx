import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { OrderBookEntry } from '@/types/trade'
import { cn, formatCurrency } from '@/utils'

interface OrderBookProps {
  asks: OrderBookEntry[]
  bids: OrderBookEntry[]
  currentPrice: number
}

function OrderRow({
  entry,
  type,
  maxTotal,
}: {
  entry: OrderBookEntry
  type: 'ask' | 'bid'
  maxTotal: number
}) {
  const fillPercent = (entry.total / maxTotal) * 100
  const colorClass = type === 'ask' ? 'text-danger' : 'text-success'
  const bgClass = type === 'ask' ? 'bg-danger/10' : 'bg-success/10'

  return (
    <div className="relative flex items-center px-4 py-0.5 text-xs">
      <div
        className={cn('absolute inset-y-0 right-0', bgClass)}
        style={{ width: `${fillPercent}%` }}
      />
      <span className={cn('z-10 w-1/3 tabular-nums', colorClass)}>
        {entry.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </span>
      <span className="z-10 w-1/3 text-right tabular-nums">
        {entry.amount.toFixed(6)}
      </span>
      <span className="z-10 w-1/3 text-right tabular-nums text-muted-foreground">
        {entry.total.toFixed(2)}
      </span>
    </div>
  )
}

export function OrderBook({ asks, bids, currentPrice }: OrderBookProps) {
  const allTotals = [...asks, ...bids].map((e) => e.total)
  const maxTotal = Math.max(...allTotals)

  return (
    <Card className="h-full gap-0 overflow-hidden p-0">
      <CardHeader className="gap-0 border-b border-muted">
        <CardTitle>Order Book</CardTitle>
      </CardHeader>

      <div className="flex items-center px-4 py-2 text-xs text-muted-foreground">
        <span className="w-1/3">Price (USD)</span>
        <span className="w-1/3 text-right">Amount (BTC)</span>
        <span className="w-1/3 text-right">Total</span>
      </div>

      <CardContent className="flex flex-1 flex-col overflow-y-auto p-0">
        <div className="flex flex-col">
          {[...asks].reverse().map((entry, i) => (
            <OrderRow key={i} entry={entry} type="ask" maxTotal={maxTotal} />
          ))}
        </div>

        <div className="border-y border-muted px-4 py-2 text-center">
          <span className="text-base font-bold">
            {formatCurrency(currentPrice)}
          </span>
        </div>

        <div className="flex flex-col">
          {bids.map((entry, i) => (
            <OrderRow key={i} entry={entry} type="bid" maxTotal={maxTotal} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
