import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import type { OrderBookEntry } from '@/types'

interface OrderBookState {
  data: Record<
    string,
    { asks: OrderBookEntry[]; bids: OrderBookEntry[]; currentPrice: number }
  >
}

const initialState: OrderBookState = {
  data: {},
}

function parseEntries(raw: [string, string][]): OrderBookEntry[] {
  let runningTotal = 0
  return raw.map(([price, amount]) => {
    const p = parseFloat(price)
    const a = parseFloat(amount)
    runningTotal += p * a
    return { price: p, amount: a, total: runningTotal }
  })
}

const orderBookSlice = createSlice({
  name: 'orderBook',
  initialState,
  reducers: {
    updateDepth(
      state,
      action: PayloadAction<{
        stream: string
        asks: [string, string][]
        bids: [string, string][]
      }>,
    ) {
      const { stream, asks, bids } = action.payload
      const parsedAsks = parseEntries(asks)
      const parsedBids = parseEntries(bids)

      const currentPrice =
        parsedBids.length > 0 && parsedAsks.length > 0
          ? (parsedBids[0].price + parsedAsks[0].price) / 2
          : (state.data[stream]?.currentPrice ?? 0)

      state.data[stream] = {
        asks: parsedAsks,
        bids: parsedBids,
        currentPrice,
      }
    },
    clearStream(state, action: PayloadAction<{ stream: string }>) {
      delete state.data[action.payload.stream]
    },
  },
})

export const orderBookActions = orderBookSlice.actions
export const orderBookReducer = orderBookSlice.reducer
