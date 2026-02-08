import { ArrowUp } from 'lucide-react'

import { Card } from '@/components/ui/card'

interface StatCardProps {
  label: string
  value: string
  change?: number
}

export function StatCard({ label, value, change }: StatCardProps) {
  return (
    <Card className="gap-0 p-4">
      <span className="text-sm text-muted-foreground">{label}</span>
      <p className="text-2xl font-bold">{value}</p>

      {change !== undefined && (
        <div className="mt-2 w-fit text-sm text-success flex items-center">
          <ArrowUp className="size-3" />
          {change}%
        </div>
      )}
    </Card>
  )
}
