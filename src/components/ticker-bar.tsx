import { ArrowDown, ArrowUp } from 'lucide-react'

import { Badge } from '@/components/ui/badge'

interface TickerBarProps {
  symbol: string
  price: string
  change: number
  high: string
  low: string
  volume: string
}

export function TickerBar({
  symbol,
  price,
  change,
  high,
  low,
  volume,
}: TickerBarProps) {
  const isPositive = change >= 0

  return (
    <div className="flex items-center gap-6 px-6 py-3">
      <div className="flex items-center h-13 gap-6">
        <div className="min-w-24">
          <span className="text-sm text-muted-foreground">{symbol}</span>
          <p className="text-2xl font-bold">{price}</p>
        </div>
        <Badge variant={isPositive ? 'success-subtle' : 'danger-subtle'}>
          {isPositive ? (
            <ArrowUp className="size-3" />
          ) : (
            <ArrowDown className="size-3" />
          )}
          {isPositive ? '+' : ''}
          {change}%
        </Badge>
      </div>
      <div className="hidden items-center gap-6 md:flex">
        <div>
          <span className="text-xs text-muted-foreground">24h High</span>
          <p className="text-sm font-medium">{high}</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground">24h Low</span>
          <p className="text-sm font-medium">{low}</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground">24h Volume</span>
          <p className="text-sm font-medium">{volume}</p>
        </div>
      </div>
    </div>
  )
}
