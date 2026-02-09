import { useMemo } from 'react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { OrderBookEntry } from '@/types'
import { formatCurrency } from '@/utils'

interface OrderBookProps {
  asks: OrderBookEntry[]
  bids: OrderBookEntry[]
  currentPrice: number
}

export function OrderBook({ asks, bids, currentPrice }: OrderBookProps) {
  const maxTotal = useMemo(() => {
    const allTotals = [...asks, ...bids].map((e) => e.total)
    return allTotals.length > 0 ? Math.max(...allTotals) : 1
  }, [asks, bids])

  const reversedAsks = useMemo(() => [...asks].reverse(), [asks])

  return (
    <Card className="flex max-h-160 flex-col gap-0 p-0">
      <CardHeader className="gap-0 border-b border-muted">
        <CardTitle>Order Book</CardTitle>
      </CardHeader>

      <div className="flex items-center px-4 py-2 text-xs text-muted-foreground">
        <span className="w-1/3">Price (USD)</span>
        <span className="w-1/3 text-right">Amount (BTC)</span>
        <span className="w-1/3 text-right">Total</span>
      </div>

      <CardContent className="flex flex-1 flex-col overflow-hidden p-0">
        <div className="flex max-h-64 flex-col overflow-y-auto">
          {reversedAsks.length === 0 && bids.length === 0 && (
            <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
              No data available
            </div>
          )}
          {reversedAsks.map((entry, i) => {
            const fillPercent = (entry.total / maxTotal) * 100
            return (
              <div
                key={i}
                className="relative flex items-center px-4 py-0.5 text-xs"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-danger/10"
                  style={{ width: `${fillPercent}%` }}
                />
                <span className="z-10 w-1/3 tabular-nums text-danger">
                  {entry.price.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}
                </span>
                <span className="z-10 w-1/3 text-right tabular-nums">
                  {entry.amount.toFixed(6)}
                </span>
                <span className="z-10 w-1/3 text-right tabular-nums text-muted-foreground">
                  {entry.total.toFixed(2)}
                </span>
              </div>
            )
          })}
        </div>

        <div className="border-y border-muted px-4 py-2 text-center">
          <span className="text-base font-bold">
            {formatCurrency(currentPrice)}
          </span>
        </div>

        <div className="flex max-h-64 flex-col overflow-y-auto">
          {bids.map((entry, i) => {
            const fillPercent = (entry.total / maxTotal) * 100
            return (
              <div
                key={i}
                className="relative flex items-center px-4 py-0.5 text-xs"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-success/10"
                  style={{ width: `${fillPercent}%` }}
                />
                <span className="z-10 w-1/3 tabular-nums text-success">
                  {entry.price.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}
                </span>
                <span className="z-10 w-1/3 text-right tabular-nums">
                  {entry.amount.toFixed(6)}
                </span>
                <span className="z-10 w-1/3 text-right tabular-nums text-muted-foreground">
                  {entry.total.toFixed(2)}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
