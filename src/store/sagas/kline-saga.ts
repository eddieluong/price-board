import { call, put, takeLatest } from 'redux-saga/effects'

import { klineActions } from '@/store/slices'
import type { CandlestickData } from '@/types'

const BINANCE_API = 'https://api.binance.com/api/v3/klines'

function* fetchKlineHistory(
  action: ReturnType<typeof klineActions.fetchHistory>,
) {
  const { symbol, interval, limit, stream } = action.payload

  try {
    const url = `${BINANCE_API}?symbol=${symbol}&interval=${interval}&limit=${limit}`
    const response: Response = yield call(fetch, url)
    const data: unknown[][] = yield call([response, response.json])

    const candles: CandlestickData[] = data.map((k) => ({
      time: Math.floor((k[0] as number) / 1000),
      open: parseFloat(k[1] as string),
      high: parseFloat(k[2] as string),
      low: parseFloat(k[3] as string),
      close: parseFloat(k[4] as string),
    }))

    // Sort by time ASC and deduplicate
    const sortedCandles = candles.sort((a, b) => a.time - b.time)
    const uniqueCandles = sortedCandles.filter(
      (candle, index, arr) =>
        index === 0 || candle.time !== arr[index - 1].time,
    )

    yield put(klineActions.setKlineHistory({ stream, candles: uniqueCandles }))
  } catch {
    // silently fail — chart keeps showing previous data or mock fallback
  }
}

export function* watchFetchKlineHistory() {
  yield takeLatest(klineActions.fetchHistory.type, fetchKlineHistory)
}
