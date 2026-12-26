'use client'

import { useState, type ReactNode } from 'react'
import { useTabs } from '@/components/ui/Tabs'
import { cx } from '@/lib/cx'
import { pad } from '@/lib/pad'
import { styles } from './WorkShowcase.styles'

interface ShowcasePlayerProps {
  labels: { list: string; pause: string; play: string }
  tabs: readonly { name: string; category: string }[]
  panels: readonly ReactNode[]
}

/** Traka napretka je CSS animacija; kad se završi, `onAnimationEnd` otvara sledeći projekat. */
export const ShowcasePlayer = ({ labels, tabs, panels }: ShowcasePlayerProps) => {
  const { selected, select, listProps, tabProps, panelProps } = useTabs(tabs.length)
  const [paused, setPaused] = useState(false)

  return (
    <div className={cx(styles.player, paused && styles.playerPaused)}>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? labels.play : labels.pause}
          className={styles.toggle}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            className="fill-current"
            aria-hidden="true"
          >
            <path d={paused ? 'M3 1.5v11l9-5.5z' : 'M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z'} />
          </svg>
        </button>
        <div {...listProps} aria-label={labels.list} className={styles.tabs}>
          {tabs.map(({ name, category }, index) => {
            const active = index === selected
            return (
              <button
                key={name}
                {...tabProps(index)}
                className={cx(styles.tab, active && styles.tabActive)}
              >
                {active && (
                  <span
                    data-progress
                    className={styles.progress}
                    onAnimationEnd={() => select((selected + 1) % tabs.length)}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.tabNumber}>{pad(index + 1)}</span>
                <span className={cx(styles.tabName, active && 'text-white')}>{name}</span>
                <span className={styles.tabCategory}>{category}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className={styles.panels}>
        {panels.map((panel, index) => (
          <div
            key={tabs[index]?.name}
            {...panelProps(index)}
            className={cx(styles.panel, index === selected ? 'animate-swap' : 'invisible')}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  )
}
