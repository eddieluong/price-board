import { useEffect } from 'react'

import { useAppDispatch } from '@/store'
import { wsActions } from '@/store/slices'

export function useMarketStream(streams: string[]) {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (streams.length === 0) return

    dispatch(wsActions.subscribe({ streams }))

    return () => {
      dispatch(wsActions.unsubscribe({ streams }))
    }
  }, [dispatch, streams])
}
