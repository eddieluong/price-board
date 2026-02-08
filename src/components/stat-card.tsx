import { ArrowDown, ArrowUp } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { cn } from '@/utils'

interface StatCardProps {
  label: string
  value: string
  change?: number
}

export function StatCard({ label, value, change }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0

  return (
    <Card className="gap-0 p-4">
      <span className="text-sm text-muted-foreground">{label}</span>
      <p className="text-2xl font-bold">{value}</p>

      {change !== undefined && (
        <div
          className={cn(
            'mt-2 flex w-fit items-center text-sm',
            isPositive ? 'text-success' : 'text-danger',
          )}
        >
          {isPositive ? (
            <ArrowUp className="size-3" />
          ) : (
            <ArrowDown className="size-3" />
          )}
          {isPositive ? '+' : ''}
          {change}%
        </div>
      )}
    </Card>
  )
}
