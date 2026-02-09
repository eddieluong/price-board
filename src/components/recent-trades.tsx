import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RecentTrade } from '@/types'
import { cn } from '@/utils'

interface RecentTradesProps {
  trades: RecentTrade[]
}

export function RecentTrades({ trades }: RecentTradesProps) {
  return (
    <Card className="flex max-h-160 flex-col gap-0 p-0">
      <CardHeader className="gap-0 border-b border-muted">
        <CardTitle>Recent Trades</CardTitle>
      </CardHeader>

      <div className="flex items-center px-4 py-2 text-xs text-muted-foreground">
        <span className="w-1/3">Price (USD)</span>
        <span className="w-1/3 text-right">Amount (BTC)</span>
        <span className="w-1/3 text-right">Time</span>
      </div>

      <CardContent className="flex flex-1 flex-col overflow-y-auto p-0">
        {trades.length === 0 && (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            No data available
          </div>
        )}
        {trades.map((trade, i) => (
          <div key={i} className="flex items-center px-4 py-0.5 text-xs">
            <span
              className={cn(
                'w-1/3 tabular-nums',
                trade.isBuy ? 'text-success' : 'text-danger',
              )}
            >
              {trade.price.toLocaleString('en-US', {
                minimumFractionDigits: 2,
              })}
            </span>
            <span className="w-1/3 text-right tabular-nums">
              {trade.amount.toFixed(6)}
            </span>
            <span className="w-1/3 text-right tabular-nums text-muted-foreground">
              {trade.time}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
