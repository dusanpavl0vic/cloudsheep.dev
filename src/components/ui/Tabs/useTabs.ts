import { useId, useState, type KeyboardEvent } from 'react'

/**
 * Headless tabovi: hook vodi stanje, tastaturu i ARIA atribute, a komponenta samo izgled.
 * Strelice, Home i End menjaju tab, kao što propisuje WAI-ARIA.
 */
export const useTabs = (count: number, onSelect?: (index: number) => void) => {
  const id = useId()
  const [selected, setSelected] = useState(0)

  const select = (index: number) => {
    setSelected(index)
    onSelect?.(index)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    select(target)
    event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[target]?.focus()
  }

  return {
    selected,
    select,
    listProps: { role: 'tablist', onKeyDown } as const,
    tabProps: (index: number) =>
      ({
        type: 'button',
        role: 'tab',
        id: `${id}-tab-${index}`,
        'aria-controls': `${id}-panel-${index}`,
        'aria-selected': index === selected,
        tabIndex: index === selected ? 0 : -1,
        onClick: () => select(index),
      }) as const,
    panelProps: (index: number) =>
      ({
        role: 'tabpanel',
        id: `${id}-panel-${index}`,
        'aria-labelledby': `${id}-tab-${index}`,
        inert: index !== selected,
      }) as const,
  }
}
