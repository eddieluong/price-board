import { useMemo } from 'react'

import { OrderBook } from '@/components'
import { useBufferedUpdates } from '@/hooks'
import { useAppSelector } from '@/store'

interface OrderBookContainerProps {
  symbol: string
}

const EMPTY_ARRAY: never[] = []

const EMPTY_DEPTH = {
  asks: EMPTY_ARRAY,
  bids: EMPTY_ARRAY,
  currentPrice: 0,
}

export function OrderBookContainer({ symbol }: OrderBookContainerProps) {
  const depthStream = `${symbol}@depth`

  // Raw data from Redux (updates 10-100 times/s)
  const rawDepth = useAppSelector(
    (state) => state.orderBook.data[depthStream] ?? EMPTY_DEPTH,
  )

  // Buffered data with rAF (max 60fps)
  const depth = useBufferedUpdates(rawDepth)

  const asks = useMemo(() => depth.asks ?? EMPTY_ARRAY, [depth.asks])
  const bids = useMemo(() => depth.bids ?? EMPTY_ARRAY, [depth.bids])
  const currentPrice = depth.currentPrice ?? 0

  return <OrderBook asks={asks} bids={bids} currentPrice={currentPrice} />
}
