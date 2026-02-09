import type { EventChannel } from 'redux-saga'
import { eventChannel } from 'redux-saga'
import {
  call,
  delay,
  fork,
  put,
  select,
  take,
  takeLatest,
} from 'redux-saga/effects'

import type { RootState } from '@/store'
import { routeMessage } from '@/store/sagas/stream-router-saga'
import { wsActions } from '@/store/slices'
import type { WsIncomingMessage } from '@/types'

let wsInstance: WebSocket | null = null
let messageId = 0

function getNextId(): number {
  messageId += 1
  return messageId
}

function createWebSocketChannel(url: string): EventChannel<WsIncomingMessage> {
  return eventChannel((emitter) => {
    const socket = new WebSocket(url)
    wsInstance = socket

    socket.onopen = () => {
      emitter({ stream: '__control__', data: { type: 'open' } })
    }

    socket.onmessage = (event: MessageEvent) => {
      try {
        const message = JSON.parse(event.data as string) as WsIncomingMessage
        emitter(message)
      } catch {
        // ignore unparseable messages
      }
    }

    socket.onerror = () => {
      emitter({ stream: '__control__', data: { type: 'error' } })
    }

    socket.onclose = () => {
      emitter({ stream: '__control__', data: { type: 'close' } })
    }

    return () => {
      // Only close if not connecting (avoid closing before connection completes)
      // readyState: 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
      if (socket.readyState === WebSocket.CONNECTING) {
        // Let it connect naturally, it will be replaced by next mount
      } else if (
        socket.readyState === WebSocket.OPEN ||
        socket.readyState === WebSocket.CLOSING
      ) {
        socket.close()
      }
      wsInstance = null
    }
  })
}

function sendMessage(message: unknown): void {
  if (wsInstance && wsInstance.readyState === WebSocket.OPEN) {
    wsInstance.send(JSON.stringify(message))
  }
}

export function* watchWebSocket() {
  yield takeLatest(wsActions.connect.type, handleWebSocket)
}

function* handleWebSocket(action: ReturnType<typeof wsActions.connect>) {
  const { url } = action.payload
  let reconnectAttempts = 0
  const maxReconnectDelay = 30000
  const baseDelay = 1000

  while (true) {
    let channel: EventChannel<WsIncomingMessage> | null = null

    try {
      channel = (yield call(
        createWebSocketChannel,
        url,
      )) as EventChannel<WsIncomingMessage>

      while (true) {
        const message = (yield take(channel)) as WsIncomingMessage

        if (message.stream === '__control__') {
          const controlData = message.data as { type: string }

          if (controlData.type === 'open') {
            yield put(wsActions.connected())
            reconnectAttempts = 0
            yield call(resubscribeAll)
          } else if (
            controlData.type === 'close' ||
            controlData.type === 'error'
          ) {
            yield put(wsActions.disconnected())
            break
          }
        } else {
          yield fork(routeMessage, message)
        }
      }
    } catch {
      yield put(wsActions.disconnected())
    } finally {
      if (channel) {
        channel.close()
      }
    }

    const reconnectDelay = Math.min(
      baseDelay * Math.pow(2, reconnectAttempts),
      maxReconnectDelay,
    )
    reconnectAttempts += 1
    yield delay(reconnectDelay)
  }
}

function* resubscribeAll() {
  const streams = (yield select(
    (state: RootState) => state.ws.streams,
  )) as string[]

  if (streams.length > 0) {
    sendMessage({
      method: 'SUBSCRIBE',
      params: streams,
      id: getNextId(),
    })
  }
}

export function* watchSubscribe() {
  while (true) {
    const action = (yield take([
      wsActions.subscribe.type,
      wsActions.unsubscribe.type,
    ])) as ReturnType<typeof wsActions.subscribe | typeof wsActions.unsubscribe>

    const connected = (yield select(
      (state: RootState) => state.ws.connected,
    )) as boolean

    if (!connected) continue

    if (action.type === wsActions.subscribe.type) {
      const { streams } = action.payload as { streams: string[] }
      sendMessage({
        method: 'SUBSCRIBE',
        params: streams,
        id: getNextId(),
      })
    } else {
      const { streams } = action.payload as { streams: string[] }
      sendMessage({
        method: 'UNSUBSCRIBE',
        params: streams,
        id: getNextId(),
      })
    }
  }
}
