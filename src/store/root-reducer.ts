import { combineReducers } from '@reduxjs/toolkit'

import {
  appReducer,
  klineReducer,
  orderBookReducer,
  tickerReducer,
  tradeReducer,
  wsReducer,
} from '@/store/slices'

export const rootReducer = combineReducers({
  app: appReducer,
  ws: wsReducer,
  trade: tradeReducer,
  kline: klineReducer,
  orderBook: orderBookReducer,
  ticker: tickerReducer,
})
