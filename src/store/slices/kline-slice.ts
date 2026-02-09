import type { PayloadAction } from '@reduxjs/toolkit'
import { createAction, createSlice } from '@reduxjs/toolkit'

import type { CandlestickData } from '@/types'

const MAX_CANDLES = 500

interface KlineState {
  data: Record<
    string,
    {
      candles: CandlestickData[] // Historical (closed)
      current: CandlestickData | null // Live updating
    }
  >
}

const initialState: KlineState = {
  data: {},
}

const klineSlice = createSlice({
  name: 'kline',
  initialState,
  reducers: {
    // Update current candle (high frequency - every update from WebSocket)
    updateCurrent(
      state,
      action: PayloadAction<{
        stream: string
        candle: CandlestickData
      }>,
    ) {
      const { stream, candle } = action.payload

      if (!state.data[stream]) {
        state.data[stream] = { candles: [], current: null }
      }

      // Only update current, don't touch candles array
      state.data[stream].current = candle
    },

    // Commit closed candle to history (low frequency - once per interval)
    commitCandle(
      state,
      action: PayloadAction<{
        stream: string
        candle: CandlestickData
      }>,
    ) {
      const { stream, candle } = action.payload
      const data = state.data[stream]

      if (!data) return

      // Skip if last candle has same timestamp (avoid duplicates)
      const lastCandle = data.candles[data.candles.length - 1]
      if (lastCandle && lastCandle.time === candle.time) {
        // Update existing candle instead of pushing duplicate
        data.candles[data.candles.length - 1] = candle
      } else {
        // Push to history
        data.candles.push(candle)
      }

      // Clear current
      data.current = null

      // Limit history
      if (data.candles.length > MAX_CANDLES) {
        data.candles.shift()
      }
    },

    // Set historical data from REST API
    setKlineHistory(
      state,
      action: PayloadAction<{
        stream: string
        candles: CandlestickData[]
      }>,
    ) {
      const { stream, candles } = action.payload

      state.data[stream] = {
        candles,
        current: null,
      }
    },

    clearStream(state, action: PayloadAction<{ stream: string }>) {
      delete state.data[action.payload.stream]
    },
  },
})

const fetchKlineHistory = createAction<{
  symbol: string
  interval: string
  limit: number
  stream: string
}>('kline/fetchHistory')

export const klineActions = {
  ...klineSlice.actions,
  fetchHistory: fetchKlineHistory,
}
export const klineReducer = klineSlice.reducer
