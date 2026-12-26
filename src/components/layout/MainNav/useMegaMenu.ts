import { useState, type FocusEvent, type KeyboardEvent } from 'react'

/** Otvara se mišem, klikom ili tastaturom; zatvara ga Escape, izlazak miša ili fokusa. */
export const useMegaMenu = () => {
  const [open, setOpen] = useState<string | null>(null)
  const close = () => setOpen(null)
  return {
    open,
    show: setOpen,
    close,
    toggle: (id: string) => setOpen((current) => (current === id ? null : id)),
    rootProps: {
      onMouseLeave: close,
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === 'Escape') close()
      },
      onBlur: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      },
    },
  }
}
