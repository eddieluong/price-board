import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import type { RecentTrade } from '@/types'

const MAX_TRADES = 50

interface TradeState {
  data: Record<string, RecentTrade[]>
}

const initialState: TradeState = {
  data: {},
}

const tradeSlice = createSlice({
  name: 'trade',
  initialState,
  reducers: {
    addTrade(
      state,
      action: PayloadAction<{ stream: string; trade: RecentTrade }>,
    ) {
      const { stream, trade } = action.payload
      if (!state.data[stream]) {
        state.data[stream] = []
      }
      state.data[stream].unshift(trade)
      if (state.data[stream].length > MAX_TRADES) {
        state.data[stream] = state.data[stream].slice(0, MAX_TRADES)
      }
    },
    clearStream(state, action: PayloadAction<{ stream: string }>) {
      delete state.data[action.payload.stream]
    },
  },
})

export const tradeActions = tradeSlice.actions
export const tradeReducer = tradeSlice.reducer
