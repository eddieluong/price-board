import './global.css'

import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'

import { App } from '@/app'
import { store } from '@/store'

// Note: StrictMode is intentionally disabled in development.
// React 18+ StrictMode causes double-mount which breaks:
// - WebSocket connections (closed before establishing)
// - useBufferedUpdates hook (rAF state reset)
// - Redux realtime subscriptions (missed updates)

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
