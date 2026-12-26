'use client'

import type { ReactNode } from 'react'
import { chipClass } from '@/components/ui/Chip'
import { cx } from '@/lib/cx'
import { styles } from './Tabs.styles'
import { useTabs } from './useTabs'

interface TabsProps {
  label: string
  tabs: readonly string[]
  /** Paneli stižu gotovi sa servera, pa njihov sadržaj ne ulazi u JavaScript. */
  panels: readonly ReactNode[]
}

export const Tabs = ({ label, tabs, panels }: TabsProps) => {
  const { selected, listProps, tabProps, panelProps } = useTabs(tabs.length)
  return (
    <>
      <div {...listProps} aria-label={label} className={styles.list}>
        {tabs.map((tab, index) => (
          <button key={tab} {...tabProps(index)} className={chipClass(index === selected)}>
            {tab}
          </button>
        ))}
      </div>
      <div className={styles.panels}>
        {panels.map((panel, index) => (
          <div
            key={tabs[index]}
            {...panelProps(index)}
            className={cx(styles.panel, index === selected ? styles.active : styles.hidden)}
          >
            {panel}
          </div>
        ))}
      </div>
    </>
  )
}
