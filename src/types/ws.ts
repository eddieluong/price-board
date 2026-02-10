// Raw trade data from WebSocket (Binance format)
export interface WsTradeData {
  e: 'trade'
  E: number
  s: string
  t: number
  p: string
  q: string
  T: number
  m: boolean
}

// Raw kline/candlestick data from WebSocket
export interface WsKlineData {
  e: 'kline'
  E: number
  s: string
  k: {
    t: number
    T: number
    s: string
    i: string
    o: string
    h: string
    l: string
    c: string
    v: string
    x: boolean
  }
}

// Raw depth/order book data from WebSocket
export interface WsDepthData {
  e: 'depthUpdate'
  E: number
  s: string
  U: number
  u: number
  b: [string, string][]
  a: [string, string][]
}

// Raw mini ticker data from WebSocket (24hr stats)
export interface WsMiniTickerData {
  e: '24hrMiniTicker'
  E: number
  s: string
  c: string
  o: string
  h: string
  l: string
  v: string
  q: string
}

// Incoming message envelope
export interface WsIncomingMessage<T = unknown> {
  stream: string
  data: T
}
