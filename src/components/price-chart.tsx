import type { UTCTimestamp } from 'lightweight-charts'
import { CandlestickSeries, ColorType, createChart } from 'lightweight-charts'
import { TrendingUp } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useTheme } from '@/hooks'
import type { CandlestickData, Timeframe } from '@/types'
import { cn } from '@/utils'

interface PriceChartProps {
  data: CandlestickData[]
  timeframe: Timeframe
  onTimeframeChange: (tf: Timeframe) => void
}

const TIMEFRAMES: Timeframe[] = ['1H', '4H', '1D', '1W', '1M', '3M', '1Y']

function getThemeColors() {
  const styles = getComputedStyle(document.documentElement)
  return {
    textColor: styles.getPropertyValue('--muted-foreground').trim(),
    borderColor: styles.getPropertyValue('--border').trim(),
  }
}

function applyThemeToChart(chart: ReturnType<typeof createChart>) {
  const { textColor, borderColor } = getThemeColors()
  chart.applyOptions({
    layout: { textColor },
    grid: {
      vertLines: { color: borderColor },
      horzLines: { color: borderColor },
    },
  })
}

export default function PriceChart({
  data,
  timeframe,
  onTimeframeChange,
}: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<ReturnType<typeof createChart> | null>(null)
  const { theme } = useTheme()

  useEffect(() => {
    if (!containerRef.current) return

    const { textColor, borderColor } = getThemeColors()

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor,
        fontFamily: 'Consolas, monospace',
      },
      width: containerRef.current.clientWidth,
      height: 400,
      grid: {
        vertLines: { color: borderColor },
        horzLines: { color: borderColor },
      },
      crosshair: { mode: 0 },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
    })

    chart
      .addSeries(CandlestickSeries, {
        upColor: '#22c55e',
        downColor: '#ef4444',
        borderVisible: false,
        wickUpColor: '#22c55e',
        wickDownColor: '#ef4444',
      })
      .setData(
        data.map((d) => ({
          time: d.time as UTCTimestamp,
          open: d.open,
          high: d.high,
          low: d.low,
          close: d.close,
        })),
      )

    chart.timeScale().fitContent()
    chartRef.current = chart

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        chart.applyOptions({ width: entry.contentRect.width })
      }
    })
    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
      chart.remove()
    }
  }, [data])

  useEffect(() => {
    if (chartRef.current) applyThemeToChart(chartRef.current)
  }, [theme])

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <CardHeader className="items-center gap-0 border-b border-muted">
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="size-4" />
          Price Chart
        </CardTitle>

        <CardAction>
          <div className="flex gap-1">
            {TIMEFRAMES.map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onTimeframeChange(tf)}
                className={cn(
                  'w-10',
                  timeframe === tf && 'pointer-events-none',
                )}
              >
                {tf}
              </Button>
            ))}
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="p-0">
        <div ref={containerRef} className="min-h-100" />
      </CardContent>
    </Card>
  )
}
