import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { DefaultLayout } from '@/layouts/default-layout'
import { EarnPage } from '@/pages/earn'
import { MarketsPage } from '@/pages/markets'
import { PortfolioPage } from '@/pages/portfolio'
import { TradePage } from '@/pages/trade'

export function App() {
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
