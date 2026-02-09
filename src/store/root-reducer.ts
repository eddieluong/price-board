import { combineReducers } from '@reduxjs/toolkit'

import {
  klineReducer,
  orderBookReducer,
  tradeReducer,
  wsReducer,
} from '@/store/slices'

export const rootReducer = combineReducers({
  ws: wsReducer,
  trade: tradeReducer,
  kline: klineReducer,
  orderBook: orderBookReducer,
})
