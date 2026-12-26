'use client'

import Link from 'next/link'
import { useRef, type ReactNode } from 'react'
import { styles } from './MobileMenu.styles'

interface MobileMenuProps {
  items: readonly { label: string; href: string }[]
  openLabel: string
  closeLabel: string
  logo: ReactNode
  footer: ReactNode
}

const MENU_ID = 'mobile-menu'

/**
 * Popover API pregledača vodi otvaranje, Escape i fokus. JavaScript samo zatvara meni
 * posle klika na link, jer navigacija ne osvežava stranicu.
 */
export const MobileMenu = ({ items, openLabel, closeLabel, logo, footer }: MobileMenuProps) => {
  const menu = useRef<HTMLDivElement>(null)
  const close = () => menu.current?.hidePopover()
  return (
    <div className={styles.root}>
      <button
        type="button"
        popoverTarget={MENU_ID}
        aria-label={openLabel}
        className={styles.trigger}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" className={styles.icon} aria-hidden="true">
          <path d="M2.5 5.5h13M2.5 12.5h13" />
        </svg>
      </button>
      <div ref={menu} id={MENU_ID} popover="auto" className={styles.menu}>
        <div className={styles.bar}>
          {logo}
          <button
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            aria-label={closeLabel}
            className={styles.trigger}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              className={styles.icon}
              aria-hidden="true"
            >
              <path d="M4 4l10 10M14 4L4 14" />
            </svg>
          </button>
        </div>
        <ul className={styles.list}>
          {items.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={close} className={styles.link}>
                {label}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Klik na link u podnožju zatvara meni. Enter na linku je takođe klik. */}
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div className={styles.footer} onClick={close}>
          {footer}
        </div>
      </div>
    </div>
  )
}
