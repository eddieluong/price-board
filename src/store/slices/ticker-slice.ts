import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

export interface TickerData {
  symbol: string
  price: number
  change24h: number
  high24h: number
  low24h: number
  volume24h: number
}

interface TickerState {
  data: Record<string, TickerData>
}

const initialState: TickerState = {
  data: {},
}

const tickerSlice = createSlice({
  name: 'ticker',
  initialState,
  reducers: {
    updateTicker(
      state,
      action: PayloadAction<{ stream: string; ticker: TickerData }>,
    ) {
      const { stream, ticker } = action.payload
      state.data[stream] = ticker
    },
    clearStream(state, action: PayloadAction<{ stream: string }>) {
      delete state.data[action.payload.stream]
    },
  },
})

export const tickerActions = tickerSlice.actions
export const tickerReducer = tickerSlice.reducer
