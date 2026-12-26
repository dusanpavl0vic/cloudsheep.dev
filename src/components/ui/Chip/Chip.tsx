import type { ComponentProps } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './Chip.styles'

interface ChipProps extends ComponentProps<'button'> {
  selected: boolean
}

/** Izgled izabranog i neizabranog dugmeta, zajednički za tabove, filtere i forme. */
export const chipClass = (selected: boolean) => cx(styles.base, selected ? styles.on : styles.off)

export const Chip = ({ selected, className, ...rest }: ChipProps) => (
  <button
    type="button"
    aria-pressed={selected}
    className={cx(chipClass(selected), className)}
    {...rest}
  />
)
