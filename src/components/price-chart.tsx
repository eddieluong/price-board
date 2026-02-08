import { Activity } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { CandlestickData } from '@/types/trade'
import { cn } from '@/utils'

interface PriceChartProps {
  data: CandlestickData[]
  timeframe: string
  onTimeframeChange: (tf: string) => void
}

const TIMEFRAMES = ['1H', '4H', '1D', '1W', '1M', '3M', '1Y']

export function PriceChart({
  data,
  timeframe,
  onTimeframeChange,
}: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<ReturnType<
    typeof import('lightweight-charts').createChart
  > | null>(null)

  useEffect(() => {
    let cancelled = false

    async function initChart() {
      const { CandlestickSeries, ColorType, createChart } =
        await import('lightweight-charts')

      if (cancelled || !containerRef.current) return

      const chart = createChart(containerRef.current, {
        layout: {
          background: { type: ColorType.Solid, color: 'transparent' },
          textColor: getComputedStyle(document.documentElement)
            .getPropertyValue('--muted-foreground')
            .trim(),
        },
        width: containerRef.current.clientWidth,
        height: 400,
        grid: {
          vertLines: { color: 'rgba(42, 46, 57, 0.12)' },
          horzLines: { color: 'rgba(42, 46, 57, 0.12)' },
        },
        crosshair: { mode: 0 },
        rightPriceScale: { borderVisible: false },
        timeScale: { borderVisible: false },
      })

      const series = chart.addSeries(CandlestickSeries, {
        upColor: '#22c55e',
        downColor: '#ef4444',
        borderVisible: false,
        wickUpColor: '#22c55e',
        wickDownColor: '#ef4444',
      })

      series.setData(
        data.map((d) => ({
          time: d.time,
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
    }

    const cleanupPromise = initChart()

    return () => {
      cancelled = true
      cleanupPromise.then((cleanup) => cleanup?.())
    }
  }, [data])

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <CardHeader className="items-center gap-0 border-b border-muted">
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-4 text-primary" />
          Price Chart
        </CardTitle>

        <CardAction>
          <div className="flex gap-1">
            {TIMEFRAMES.map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? 'default' : 'ghost'}
                size="xs"
                onClick={() => onTimeframeChange(tf)}
                className={cn(timeframe === tf && 'pointer-events-none')}
              >
                {tf}
              </Button>
            ))}
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="p-0">
        <div ref={containerRef} className="min-h-[400px]" />
      </CardContent>
    </Card>
  )
}
