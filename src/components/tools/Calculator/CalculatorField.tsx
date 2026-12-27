import type { Field } from '@/features/calculators'
import { cx } from '@/lib/cx'
import { styles } from './Calculator.styles'

interface CalculatorFieldProps {
  field: Field
  label: string
  value: string
  invalid: boolean
  onChange: (value: string) => void
}

export const CalculatorField = ({
  field,
  label,
  value,
  invalid,
  onChange,
}: CalculatorFieldProps) => {
  const shared = { name: field.id, value } as const
  return (
    <label className={styles.field}>
      {label}
      {field.options ? (
        <select
          {...shared}
          className={cx(styles.control, styles.select)}
          onChange={(event) => onChange(event.target.value)}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <span className={styles.controlWrap}>
          <input
            {...shared}
            className={cx(styles.control, field.unit && styles.withUnit)}
            type="number"
            step={field.integer ? 1 : 'any'}
            inputMode={field.min === undefined ? undefined : 'decimal'}
            aria-invalid={invalid}
            onChange={(event) => onChange(event.target.value)}
          />
          {field.unit && <span className={styles.unit}>{field.unit}</span>}
        </span>
      )}
    </label>
  )
}
