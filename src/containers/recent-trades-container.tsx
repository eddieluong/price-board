import { RecentTrades } from '@/components'
import { useBufferedUpdates } from '@/hooks'
import { useAppSelector } from '@/store'

interface RecentTradesContainerProps {
  symbol: string
}

const EMPTY_ARRAY: never[] = []

export function RecentTradesContainer({ symbol }: RecentTradesContainerProps) {
  const tradeStream = `${symbol}@trade`

  // Raw trades from Redux (updates 10-50 times/s)
  const rawTrades =
    useAppSelector((state) => state.trade.data[tradeStream]) ?? EMPTY_ARRAY

  // Buffered trades with rAF (max 60fps)
  const trades = useBufferedUpdates(rawTrades)

  return <RecentTrades trades={trades} />
}
