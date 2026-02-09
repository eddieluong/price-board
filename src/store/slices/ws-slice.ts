import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

interface WsState {
  connected: boolean
  url: string
  streams: string[]
}

const initialState: WsState = {
  connected: false,
  url: '',
  streams: [],
}

const wsSlice = createSlice({
  name: 'ws',
  initialState,
  reducers: {
    connect(state, action: PayloadAction<{ url: string }>) {
      state.url = action.payload.url
    },
    connected(state) {
      state.connected = true
    },
    disconnected(state) {
      state.connected = false
    },
    subscribe(state, action: PayloadAction<{ streams: string[] }>) {
      const newStreams = action.payload.streams.filter(
        (s) => !state.streams.includes(s),
      )
      state.streams.push(...newStreams)
    },
    unsubscribe(state, action: PayloadAction<{ streams: string[] }>) {
      state.streams = state.streams.filter(
        (s) => !action.payload.streams.includes(s),
      )
    },
  },
})

export const wsActions = wsSlice.actions
export const wsReducer = wsSlice.reducer
