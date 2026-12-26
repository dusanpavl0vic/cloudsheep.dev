/** E24 niz: standardne vrednosti otpornika unutar jedne dekade (tolerancija 5%). */
const E24 = [
  1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8,
  7.5, 8.2, 9.1,
] as const

/** Prva standardna vrednost koja nije manja od tražene. */
export const nextE24 = (ohms: number): number => {
  const decade = 10 ** Math.floor(Math.log10(ohms))
  const normalized = ohms / decade
  const step = E24.find((value) => value >= normalized - 1e-9)
  return Number(((step ?? 10) * decade).toPrecision(3))
}

const PREFIXES = [
  [1e9, 'G'],
  [1e6, 'M'],
  [1e3, 'k'],
  [1, ''],
  [1e-3, 'm'],
  [1e-6, 'µ'],
  [1e-9, 'n'],
  [1e-12, 'p'],
] as const

/** `si(0.0047, 'A')` → `{ value: 4.7, unit: 'mA' }`. */
export const si = (value: number, unit: string): { value: number; unit: string } => {
  if (value === 0) return { value, unit }
  const magnitude = Math.abs(value)
  const [factor, prefix] = PREFIXES.find(([limit]) => magnitude >= limit * 0.9999999) ?? [
    1e-12,
    'p',
  ]
  return { value: value / factor, unit: `${prefix}${unit}` }
}

const DURATIONS = [
  [31_557_600, 'years'],
  [86_400, 'days'],
  [3_600, 'h'],
  [60, 'min'],
] as const

/** Sekunde u najčitljiviju jedinicu, od nanosekundi do godina. */
export const duration = (seconds: number): { value: number; unit: string } => {
  const match = DURATIONS.find(([limit]) => seconds >= limit)
  return match ? { value: seconds / match[0], unit: match[1] } : si(seconds, 's')
}
