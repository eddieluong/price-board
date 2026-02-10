import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

interface AppState {
  selectedPairId: string
}

const initialState: AppState = {
  selectedPairId: 'btc-usdt',
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSelectedPair(state, action: PayloadAction<string>) {
      state.selectedPairId = action.payload
    },
  },
})

export const appActions = appSlice.actions
export const appReducer = appSlice.reducer
