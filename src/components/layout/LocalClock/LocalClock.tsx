'use client'

import { SITE } from '@/lib/site'
import { useClock } from './useClock'
import { styles } from './LocalClock.styles'

export const LocalClock = ({ place }: { place: string }) => {
  const time = useClock(SITE.timeZone)
  return (
    <span className={styles.clock}>
      {place} {time}
    </span>
  )
}
