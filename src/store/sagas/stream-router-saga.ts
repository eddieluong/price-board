import { put } from 'redux-saga/effects'

import {
  klineActions,
  orderBookActions,
  tickerActions,
  tradeActions,
} from '@/store/slices'
import type {
  WsDepthData,
  WsIncomingMessage,
  WsKlineData,
  WsMiniTickerData,
  WsTradeData,
} from '@/types'

function parseStreamType(stream: string): string | null {
  const atIndex = stream.indexOf('@')
  if (atIndex === -1) return null
  const suffix = stream.slice(atIndex + 1)
  if (suffix.startsWith('kline')) return 'kline'
  if (suffix.startsWith('depth')) return 'depth'
  if (suffix === 'trade') return 'trade'
  if (suffix === 'miniTicker') return 'miniTicker'
  return null
}

// Route incoming WebSocket message to the correct slice
// based on stream type suffix (@trade, @kline, @depth, @miniTicker).
// Transforms raw Binance data format into app-level types.
export function* routeMessage(message: WsIncomingMessage) {
  const { stream, data } = message
  if (!stream) return
  const streamType = parseStreamType(stream)

  switch (streamType) {
    case 'trade': {
      const raw = data as WsTradeData
      yield put(
        tradeActions.addTrade({
          stream,
          trade: {
            price: parseFloat(raw.p),
            amount: parseFloat(raw.q),
            time: new Date(raw.T).toLocaleTimeString('en-US', {
              hour12: false,
            }),
            isBuy: !raw.m,
          },
        }),
      )
      break
    }

    case 'kline': {
      const raw = data as WsKlineData
      const candle = {
        time: Math.floor(raw.k.t / 1000),
        open: parseFloat(raw.k.o),
        high: parseFloat(raw.k.h),
        low: parseFloat(raw.k.l),
        close: parseFloat(raw.k.c),
      }

      if (raw.k.x) {
        // Candle closed → commit to history
        yield put(klineActions.commitCandle({ stream, candle }))
      } else {
        // Live update → update current
        yield put(klineActions.updateCurrent({ stream, candle }))
      }
      break
    }

    case 'depth': {
      const raw = data as WsDepthData
      yield put(
        orderBookActions.updateDepth({
          stream,
          asks: raw.a,
          bids: raw.b,
        }),
      )
      break
    }

    case 'miniTicker': {
      const raw = data as WsMiniTickerData
      const closePrice = parseFloat(raw.c)
      const openPrice = parseFloat(raw.o)
      const change24h =
        openPrice > 0 ? ((closePrice - openPrice) / openPrice) * 100 : 0

      yield put(
        tickerActions.updateTicker({
          stream,
          ticker: {
            symbol: raw.s,
            price: closePrice,
            change24h: parseFloat(change24h.toFixed(2)),
            high24h: parseFloat(raw.h),
            low24h: parseFloat(raw.l),
            volume24h: parseFloat(raw.q),
          },
        }),
      )
      break
    }

    default:
      break
  }
}
