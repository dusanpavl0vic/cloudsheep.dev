import type { Field, Values } from './types'

/** Vraća `id` prvog neispravnog polja ili `null` ako je sve u redu. */
export const findInvalidField = (fields: readonly Field[], values: Values): string | null => {
  const invalid = fields.find((field) => {
    const value = values[field.id]
    if (value === undefined || !Number.isFinite(value)) return true
    if (field.integer && !Number.isInteger(value)) return true
    if (field.min !== undefined && (field.exclusive ? value <= field.min : value < field.min))
      return true
    return field.max !== undefined && value > field.max
  })
  return invalid?.id ?? null
}
