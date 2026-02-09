import { all, fork } from 'redux-saga/effects'

import {
  watchFetchKlineHistory,
  watchSubscribe,
  watchWebSocket,
} from '@/store/sagas'

export function* rootSaga() {
  yield all([
    fork(watchWebSocket),
    fork(watchSubscribe),
    fork(watchFetchKlineHistory),
  ])
}
