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
