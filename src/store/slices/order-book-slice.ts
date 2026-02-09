import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import type { OrderBookEntry } from '@/types'

// Limit depth levels for performance (top 20 bids + 20 asks)
const MAX_DEPTH_LEVELS = 20

interface OrderBookState {
  data: Record<
    string,
    { asks: OrderBookEntry[]; bids: OrderBookEntry[]; currentPrice: number }
  >
}

const initialState: OrderBookState = {
  data: {},
}

// Apply incremental diff updates to price levels
function applyDiff(
  levels: OrderBookEntry[],
  updates: [string, string][],
  sortAsc: boolean,
): OrderBookEntry[] {
  const result = [...levels]

  updates.forEach(([priceStr, qtyStr]) => {
    const price = parseFloat(priceStr)
    const qty = parseFloat(qtyStr)

    const idx = result.findIndex((entry) => entry.price === price)

    if (qty === 0) {
      // Remove price level
      if (idx >= 0) {
        result.splice(idx, 1)
      }
    } else {
      // Update or insert
      if (idx >= 0) {
        // Update existing level (keep total, will recalculate later)
        result[idx] = { price, amount: qty, total: 0 }
      } else {
        // Insert new level
        result.push({ price, amount: qty, total: 0 })
      }
    }
  })

  // Sort: bids descending, asks ascending
  result.sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price))

  // Limit depth
  const limited = result.slice(0, MAX_DEPTH_LEVELS)

  // Recalculate running totals
  let runningTotal = 0
  limited.forEach((entry) => {
    runningTotal += entry.price * entry.amount
    entry.total = runningTotal
  })

  return limited
}

const orderBookSlice = createSlice({
  name: 'orderBook',
  initialState,
  reducers: {
    // Incremental diff update (performance optimized)
    updateDepth(
      state,
      action: PayloadAction<{
        stream: string
        asks: [string, string][]
        bids: [string, string][]
      }>,
    ) {
      const { stream, asks, bids } = action.payload

      if (!state.data[stream]) {
        // Initialize with empty depth
        state.data[stream] = {
          asks: [],
          bids: [],
          currentPrice: 0,
        }
      }

      const depth = state.data[stream]

      // Apply incremental updates
      depth.asks = applyDiff(depth.asks, asks, true) // ascending
      depth.bids = applyDiff(depth.bids, bids, false) // descending

      // Update current price (mid-market)
      if (depth.bids.length > 0 && depth.asks.length > 0) {
        depth.currentPrice = (depth.bids[0].price + depth.asks[0].price) / 2
      }
    },

    clearStream(state, action: PayloadAction<{ stream: string }>) {
      delete state.data[action.payload.stream]
    },
  },
})

export const orderBookActions = orderBookSlice.actions
export const orderBookReducer = orderBookSlice.reducer
