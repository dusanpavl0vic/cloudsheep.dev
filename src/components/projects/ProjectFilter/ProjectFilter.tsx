'use client'

import { useState, type ReactNode } from 'react'
import { Chip } from '@/components/ui/Chip'
import { styles } from './ProjectFilter.styles'

interface ProjectFilterProps {
  label: string
  allLabel: string
  filters: readonly { id: string; label: string }[]
  items: readonly { id: string; kinds: readonly string[]; card: ReactNode }[]
}

/** Kartice stižu iscrtane sa servera. Filter ih samo sakriva, pa su sve u HTML-u za pretraživače. */
export const ProjectFilter = ({ label, allLabel, filters, items }: ProjectFilterProps) => {
  const [active, setActive] = useState<string | null>(null)
  const matches = (kinds: readonly string[]) => active === null || kinds.includes(active)

  return (
    <>
      <div role="group" aria-label={label} className={styles.filters}>
        <Chip selected={active === null} onClick={() => setActive(null)}>
          {allLabel} <span className={styles.count}>{items.length}</span>
        </Chip>
        {filters.map((filter) => (
          <Chip
            key={filter.id}
            selected={active === filter.id}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}{' '}
            <span className={styles.count}>
              {items.filter(({ kinds }) => kinds.includes(filter.id)).length}
            </span>
          </Chip>
        ))}
      </div>
      <ul className={styles.list}>
        {items.map(({ id, kinds, card }) => (
          <li key={id} hidden={!matches(kinds)} className={styles.item}>
            {card}
          </li>
        ))}
      </ul>
    </>
  )
}
