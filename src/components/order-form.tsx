import { Info, TrendingDown, TrendingUp, Wallet } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { Slider } from '@/components/ui/slider'
import { cn, formatCurrency } from '@/utils'

type OrderSide = 'buy' | 'sell'
type OrderType = 'limit' | 'market'

interface OrderFormProps {
  side: OrderSide
  orderType: OrderType
  price: string
  amount: string
  sliderValue: number
  balanceUsd: number
  balanceBtc: number
  baseAsset: string
  quoteAsset: string
  total: number
  onSideChange: (side: OrderSide) => void
  onOrderTypeChange: (type: OrderType) => void
  onPriceChange: (price: string) => void
  onAmountChange: (amount: string) => void
  onSliderChange: (value: number) => void
  onPercentClick: (percent: number) => void
  onSubmit: () => void
}

export function OrderForm({
  side,
  orderType,
  price,
  amount,
  sliderValue,
  balanceUsd,
  balanceBtc,
  baseAsset,
  quoteAsset,
  total,
  onSideChange,
  onOrderTypeChange,
  onPriceChange,
  onAmountChange,
  onSliderChange,
  onPercentClick,
  onSubmit,
}: OrderFormProps) {
  const isBuy = side === 'buy'

  return (
    <Card className="gap-4 p-4">
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <Button
          variant={isBuy ? 'success' : 'ghost'}
          size="sm"
          className="flex-1"
          onClick={() => onSideChange('buy')}
        >
          <TrendingUp className="size-4" />
          Buy
        </Button>
        <Button
          variant={!isBuy ? 'danger' : 'ghost'}
          size="sm"
          className="flex-1"
          onClick={() => onSideChange('sell')}
        >
          <TrendingDown className="size-4" />
          Sell
        </Button>
      </div>

      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <Button
          variant={orderType === 'limit' ? 'default' : 'ghost'}
          size="xs"
          className="flex-1"
          onClick={() => onOrderTypeChange('limit')}
        >
          Limit Order
        </Button>
        <Button
          variant={orderType === 'market' ? 'default' : 'ghost'}
          size="xs"
          className="flex-1"
          onClick={() => onOrderTypeChange('market')}
        >
          Market Order
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <Wallet className="size-4 text-muted-foreground" />
        <span className="text-muted-foreground">Available Balance</span>
      </div>
      <div className="flex justify-between text-sm">
        <div>
          <span className="text-xs text-muted-foreground">{quoteAsset}</span>
          <p className="font-bold">{formatCurrency(balanceUsd)}</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-muted-foreground">{baseAsset}</span>
          <p className="font-bold">{balanceBtc.toFixed(6)}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            Price
          </label>
          <InputGroup>
            <InputGroupInput
              type="text"
              value={price}
              onChange={(e) => onPriceChange(e.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{quoteAsset}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            Amount
          </label>
          <InputGroup>
            <InputGroupInput
              type="text"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{baseAsset}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Amount</span>
          <span className={cn(isBuy ? 'text-success' : 'text-danger')}>
            {sliderValue}%
          </span>
        </div>
        <Slider
          value={[sliderValue]}
          onValueChange={(v) => onSliderChange(v[0])}
          max={100}
          step={1}
        />
        <div className="flex gap-2">
          {[25, 50, 75, 100].map((pct) => (
            <Button
              key={pct}
              variant="outline"
              size="xs"
              className="flex-1"
              onClick={() => onPercentClick(pct)}
            >
              {pct}%
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Total</span>
        <div className="text-right">
          <p className="text-lg font-bold">{formatCurrency(total)}</p>
          <span className="text-xs text-muted-foreground">{quoteAsset}</span>
        </div>
      </div>

      {orderType === 'limit' && (
        <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-3 shrink-0" />
          Limit order will execute when price reaches{' '}
          {formatCurrency(Number(price) || 0)}
        </p>
      )}

      <Button
        variant={isBuy ? 'success' : 'danger'}
        className="w-full"
        onClick={onSubmit}
      >
        {isBuy ? 'Buy' : 'Sell'} {baseAsset}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Estimated fee: ~0.10% &bull; Min order: $10
      </p>
    </Card>
  )
}
