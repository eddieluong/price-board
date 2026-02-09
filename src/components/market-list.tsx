import { ArrowDown, ArrowUp, Star } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { MarketPair } from '@/types'
import { cn, formatCurrency, formatVolume } from '@/utils'

interface MarketListProps {
  pairs: MarketPair[]
  activePairId: string
  onSelectPair: (id: string) => void
  onToggleFavorite: (id: string) => void
}

function MarketRow({
  pair,
  isActive,
  onSelectPair,
  onToggleFavorite,
}: {
  pair: MarketPair
  isActive: boolean
  onSelectPair: (id: string) => void
  onToggleFavorite: (id: string) => void
}) {
  const isPositive = pair.change24h >= 0

  return (
    <TableRow
      onClick={() => onSelectPair(pair.id)}
      className={cn(
        'cursor-pointer border-none hover:bg-muted',
        isActive && 'bg-muted hover:bg-muted',
      )}
    >
      <TableCell className="rounded-l-md border-b border-b-muted px-1 py-3">
        <div className="flex items-center gap-2">
          <Star
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite(pair.id)
            }}
            className={cn(
              'size-3.5 cursor-pointer',
              pair.isFavorite
                ? 'fill-warning text-warning'
                : 'text-muted-foreground hover:text-warning',
            )}
          />
          <div>
            <p className="text-sm">{pair.pair}</p>
            <p className="text-xs text-muted-foreground">{pair.symbol}</p>
          </div>
        </div>
      </TableCell>

      <TableCell className="border-b border-b-muted px-1 py-3 text-right text-base">
        {formatCurrency(pair.price)}
      </TableCell>

      <TableCell className="rounded-r-md border-b border-b-muted px-1 py-3 text-right">
        <span
          className={cn(
            'flex items-center justify-end gap-0.5 text-sm',
            isPositive ? 'text-success' : 'text-danger',
          )}
        >
          {isPositive ? (
            <ArrowUp className="size-3" />
          ) : (
            <ArrowDown className="size-3" />
          )}
          {isPositive ? '+' : ''}
          {pair.change24h}%
        </span>
        <span className="text-xs text-muted-foreground">
          {formatVolume(pair.volume24h)}
        </span>
      </TableCell>
    </TableRow>
  )
}

export function MarketList({
  pairs = [],
  activePairId,
  onSelectPair,
  onToggleFavorite,
}: MarketListProps) {
  console.log('🔄 MarketList render', {
    pairsLength: pairs.length,
    activePairId,
  })

  return (
    <Card className="min-w-77 gap-0 overflow-hidden p-0">
      <CardHeader className="gap-0 h-13 border-b border-muted">
        <CardTitle>Markets</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Table className="border-separate border-spacing-0">
          <TableHeader>
            <TableRow className="text-xs hover:bg-transparent">
              <TableHead className="border-b border-b-muted px-1 py-3 font-normal text-muted-foreground">
                Pair
              </TableHead>
              <TableHead className="border-b border-b-muted px-1 py-3 text-right font-normal text-muted-foreground">
                Price
              </TableHead>
              <TableHead className="border-b border-b-muted px-1 py-3 text-right font-normal text-muted-foreground">
                24h Stats
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pairs.map((pair) => (
              <MarketRow
                key={pair.id}
                pair={pair}
                isActive={pair.id === activePairId}
                onSelectPair={onSelectPair}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
