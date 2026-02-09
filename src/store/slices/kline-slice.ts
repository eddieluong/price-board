import type { PayloadAction } from '@reduxjs/toolkit'
import { createAction, createSlice } from '@reduxjs/toolkit'

import type { CandlestickData } from '@/types'

interface KlineState {
  data: Record<string, CandlestickData[]>
}

const initialState: KlineState = {
  data: {},
}

const klineSlice = createSlice({
  name: 'kline',
  initialState,
  reducers: {
    updateKline(
      state,
      action: PayloadAction<{
        stream: string
        candle: CandlestickData
        isClosed: boolean
      }>,
    ) {
      const { stream, candle, isClosed } = action.payload
      if (!state.data[stream]) {
        state.data[stream] = []
      }

      const existing = state.data[stream]
      const lastIndex = existing.length - 1

      if (lastIndex >= 0 && existing[lastIndex].time === candle.time) {
        existing[lastIndex] = candle
      } else if (isClosed || lastIndex < 0) {
        existing.push(candle)
      }
    },
    setKlineHistory(
      state,
      action: PayloadAction<{
        stream: string
        candles: CandlestickData[]
      }>,
    ) {
      state.data[action.payload.stream] = action.payload.candles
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
