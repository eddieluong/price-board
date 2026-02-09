import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { DefaultLayout } from '@/layouts'
import { EarnPage } from '@/pages/earn'
import { MarketsPage } from '@/pages/markets'
import { PortfolioPage } from '@/pages/portfolio'
import { TradePage } from '@/pages/trade'
import { useAppDispatch } from '@/store'
import { wsActions } from '@/store/slices'

const WS_URL = 'wss://stream.binance.com:9443/stream'

export function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(wsActions.connect({ url: WS_URL }))
  }, [dispatch])

  return (
    <BrowserRouter>
      <DefaultLayout>
        <Routes>
          <Route path="/" element={<TradePage />} />
          <Route path="/markets" element={<MarketsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/earn" element={<EarnPage />} />
        </Routes>
      </DefaultLayout>
    </BrowserRouter>
  )
}
