import { OrderBook } from '@/components'
import { useAppSelector } from '@/store'

interface OrderBookContainerProps {
  symbol: string
}

const EMPTY_ARRAY: never[] = []

export function OrderBookContainer({ symbol }: OrderBookContainerProps) {
  const depthStream = `${symbol}@depth`
  const orderBookData = useAppSelector(
    (state) => state.orderBook.data[depthStream],
  )

  const asks = orderBookData?.asks ?? EMPTY_ARRAY
  const bids = orderBookData?.bids ?? EMPTY_ARRAY
  const currentPrice = orderBookData?.currentPrice ?? 0

  return <OrderBook asks={asks} bids={bids} currentPrice={currentPrice} />
}
