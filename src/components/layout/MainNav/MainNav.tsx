'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './MainNav.styles'
import { useMegaMenu } from './useMegaMenu'

export interface NavItem {
  id: string
  label: string
  href: string
  /** Sadržaj velikog menija, iscrtan na serveru. */
  panel?: ReactNode
}

interface MainNavProps {
  label: string
  items: readonly NavItem[]
}

export const MainNav = ({ label, items }: MainNavProps) => {
  const pathname = usePathname()
  const menu = useMegaMenu()
  const isActive = (href: string) =>
    !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`))

  return (
    <nav aria-label={label} className={styles.root} {...menu.rootProps}>
      <ul className={styles.list}>
        {items.map(({ id, label: text, href, panel }) => {
          const open = menu.open === id
          return (
            <li key={id} className={styles.item} onMouseEnter={() => menu.show(panel ? id : null)}>
              <Link
                href={href}
                onClick={menu.close}
                aria-current={isActive(href) ? 'page' : undefined}
                className={cx(
                  styles.link,
                  panel ? styles.linkWithPanel : styles.linkPlain,
                  isActive(href) && styles.active,
                )}
              >
                {text}
              </Link>
              {panel && (
                <>
                  <button
                    type="button"
                    aria-label={text}
                    aria-expanded={open}
                    onClick={() => menu.toggle(id)}
                    className={styles.toggle}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      className={cx(styles.chevron, open && styles.chevronOpen)}
                      aria-hidden="true"
                    >
                      <path d="M2 3.5l3 3 3-3" />
                    </svg>
                  </button>
                  {/* Klik na bilo koji link u panelu zatvara meni. Enter na linku je takođe klik. */}
                  {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                  <div
                    className={cx(styles.panel, open ? styles.panelOpen : styles.panelClosed)}
                    onClick={menu.close}
                  >
                    {panel}
                  </div>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
