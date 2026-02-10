// Trading pair metadata (static config)
// Price data comes from WebSocket real-time streams
export interface PairConfig {
  id: string
  symbol: string
  pair: string
  baseAsset: string
  quoteAsset: string
}

export const TRADING_PAIRS: PairConfig[] = [
  {
    id: 'btc-usdt',
    symbol: 'BTCUSDT',
    pair: 'BTC/USDT',
    baseAsset: 'BTC',
    quoteAsset: 'USDT',
  },
  {
    id: 'eth-usdt',
    symbol: 'ETHUSDT',
    pair: 'ETH/USDT',
    baseAsset: 'ETH',
    quoteAsset: 'USDT',
  },
  {
    id: 'bnb-usdt',
    symbol: 'BNBUSDT',
    pair: 'BNB/USDT',
    baseAsset: 'BNB',
    quoteAsset: 'USDT',
  },
  {
    id: 'sol-usdt',
    symbol: 'SOLUSDT',
    pair: 'SOL/USDT',
    baseAsset: 'SOL',
    quoteAsset: 'USDT',
  },
  {
    id: 'ada-usdt',
    symbol: 'ADAUSDT',
    pair: 'ADA/USDT',
    baseAsset: 'ADA',
    quoteAsset: 'USDT',
  },
  {
    id: 'xrp-usdt',
    symbol: 'XRPUSDT',
    pair: 'XRP/USDT',
    baseAsset: 'XRP',
    quoteAsset: 'USDT',
  },
]
