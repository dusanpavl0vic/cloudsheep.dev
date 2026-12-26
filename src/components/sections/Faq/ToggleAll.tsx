'use client'

import { useState } from 'react'
import { styles } from './Faq.styles'

interface ToggleAllProps {
  listId: string
  expand: string
  collapse: string
}

/** Pitanja su obični <details>, pa rade i bez JavaScript-a. Ovo ih samo otvara odjednom. */
export const ToggleAll = ({ listId, expand, collapse }: ToggleAllProps) => {
  const [open, setOpen] = useState(false)
  const toggle = () => {
    document
      .getElementById(listId)
      ?.querySelectorAll('details')
      .forEach((item) => {
        item.open = !open
      })
    setOpen(!open)
  }
  return (
    <button type="button" onClick={toggle} aria-controls={listId} className={styles.toggle}>
      {open ? collapse : expand}
    </button>
  )
}
