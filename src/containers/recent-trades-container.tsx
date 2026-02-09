import { RecentTrades } from '@/components'
import { useAppSelector } from '@/store'

interface RecentTradesContainerProps {
  symbol: string
}

const EMPTY_ARRAY: never[] = []

export function RecentTradesContainer({ symbol }: RecentTradesContainerProps) {
  const tradeStream = `${symbol}@trade`
  const trades =
    useAppSelector((state) => state.trade.data[tradeStream]) ?? EMPTY_ARRAY

  return <RecentTrades trades={trades} />
}
