import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 65432.15 → "$65,432.15"
export function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

// 2845100000 → "$2,845.1M", 1230000000000 → "$1.2T"
export function formatVolume(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(1)}T`
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
  return `$${value.toLocaleString('en-US')}`
}

// Format large numbers with T/B/M/K suffix
export function formatLargeNumber(
  num: number,
  options: { prefix?: string; decimals?: number } = {},
): string {
  const { prefix = '$', decimals = 2 } = options

  if (num >= 1e12) return `${prefix}${(num / 1e12).toFixed(decimals)}T`
  if (num >= 1e9) return `${prefix}${(num / 1e9).toFixed(decimals)}B`
  if (num >= 1e6) return `${prefix}${(num / 1e6).toFixed(decimals)}M`
  if (num >= 1e3) return `${prefix}${(num / 1e3).toFixed(decimals)}K`
  return `${prefix}${num.toFixed(decimals)}`
}
