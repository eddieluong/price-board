import { useState } from 'react'

import { OrderForm } from '@/components'
import { TRADING_PAIRS } from '@/data'
import { useAppSelector } from '@/store'

export function TradeOrderPanel() {
  const selectedPairId = useAppSelector((state) => state.app.selectedPairId)
  const pair =
    TRADING_PAIRS.find((p) => p.id === selectedPairId) ?? TRADING_PAIRS[0]

  const [side, setSide] = useState<'buy' | 'sell'>('sell')
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit')
  const [price, setPrice] = useState('0')
  const [amount, setAmount] = useState('0.085000')
  const [sliderValue, setSliderValue] = useState(17)

  const balanceUsd = 10000
  const balanceBtc = 0.5

  const total = (Number(price) || 0) * (Number(amount) || 0)

  const handlePercentClick = (percent: number) => {
    setSliderValue(percent)

    if (side === 'buy') {
      const maxAmount = balanceUsd / (Number(price) || 1)
      setAmount((maxAmount * (percent / 100)).toFixed(6))
    } else {
      setAmount((balanceBtc * (percent / 100)).toFixed(6))
    }
  }

  const handleSliderChange = (value: number) => {
    setSliderValue(value)

    if (side === 'buy') {
      const maxAmount = balanceUsd / (Number(price) || 1)
      setAmount((maxAmount * (value / 100)).toFixed(6))
    } else {
      setAmount((balanceBtc * (value / 100)).toFixed(6))
    }
  }

  const handleSubmit = () => {
    // placeholder
  }

  return (
    <OrderForm
      side={side}
      orderType={orderType}
      price={price}
      amount={amount}
      sliderValue={sliderValue}
      balanceUsd={balanceUsd}
      balanceBtc={balanceBtc}
      baseAsset={pair.baseAsset}
      quoteAsset={pair.quoteAsset}
      total={total}
      onSideChange={setSide}
      onOrderTypeChange={setOrderType}
      onPriceChange={setPrice}
      onAmountChange={setAmount}
      onSliderChange={handleSliderChange}
      onPercentClick={handlePercentClick}
      onSubmit={handleSubmit}
    />
  )
}
