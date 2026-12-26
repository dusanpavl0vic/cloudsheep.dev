import { useSyncExternalStore } from 'react'

const REFRESH_MS = 10_000

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, REFRESH_MS)
  return () => clearInterval(id)
}

/** Sat je spoljni izvor podataka, pa ide kroz `useSyncExternalStore`, a ne kroz `useEffect`. */
export const useClock = (timeZone: string): string =>
  useSyncExternalStore(
    subscribe,
    // `timeZoneName` daje CET zimi, a CEST leti.
    () =>
      new Date().toLocaleTimeString('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }),
    () => '--:--',
  )
