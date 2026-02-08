export interface MarketPair {
  id: string
  symbol: string
  pair: string
  baseAsset: string
  quoteAsset: string
  price: number
  change24h: number
  volume24h: number
  isFavorite: boolean
}

export interface MarketStat {
  label: string
  value: string
  change?: number
}

export type Timeframe = '1H' | '4H' | '1D' | '1W' | '1M' | '3M' | '1Y'

export interface CandlestickData {
  time: string
  open: number
  high: number
  low: number
  close: number
}

export interface OrderBookEntry {
  price: number
  amount: number
  total: number
}

export interface RecentTrade {
  price: number
  amount: number
  time: string
  isBuy: boolean
}
