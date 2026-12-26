export type ProjectType = 'website' | 'webapp' | 'mobile' | 'embedded' | 'algorithm'
export type Pace = 'standard' | 'focused'
export type Phase = 'discover' | 'design' | 'build' | 'launch'

interface TypeRule {
  /** Nedelje za osnovnu verziju, bez dodataka. */
  base: number
  /** Dodatak i koliko nedelja traži. */
  features: Record<string, number>
}

export const RULES = {
  website: { base: 3, features: { cms: 1, i18n: 1, forms: 0.5, animation: 1 } },
  webapp: {
    base: 7,
    features: { accounts: 1, payments: 1.5, admin: 1.5, integrations: 1.5, realtime: 2, i18n: 1 },
  },
  mobile: { base: 8, features: { stores: 2, accounts: 1, offline: 2, push: 1, payments: 1.5 } },
  embedded: {
    base: 8,
    features: { wireless: 1.5, ota: 1.5, lowpower: 1.5, motors: 2, dashboard: 3, linux: 3 },
  },
  algorithm: { base: 3, features: { dataset: 1.5, optimize: 2, visual: 1.5, api: 1 } },
} as const satisfies Record<ProjectType, TypeRule>

export const PROJECT_TYPES = Object.keys(RULES) as ProjectType[]
export const featuresOf = (type: ProjectType): string[] => Object.keys(RULES[type].features)

const PHASE_SHARE: readonly (readonly [Phase, number])[] = [
  ['discover', 0.1],
  ['design', 0.25],
  ['build', 0.5],
  ['launch', 0.15],
]

/** Manji prvi obim skraćuje rok; petina otpada na ono što može da sačeka drugu verziju. */
const FOCUSED_FACTOR = 0.8

const toTenth = (value: number) => Math.round(value * 10) / 10

/** Poslednja faza dobija ostatak, pa zbir prikazanih brojeva uvek daje ukupan rok. */
const withExactSum = (weeks: number) => {
  let left = weeks
  return PHASE_SHARE.map(([phase, share], index) => {
    const length = toTenth(index === PHASE_SHARE.length - 1 ? left : weeks * share)
    left -= length
    return { phase, share, weeks: length }
  })
}

export const estimate = (type: ProjectType, features: readonly string[], pace: Pace) => {
  const rule: TypeRule = RULES[type]
  const extra = features.reduce((sum, feature) => sum + (rule.features[feature] ?? 0), 0)
  const weeks = Math.max(
    1,
    Math.round((rule.base + extra) * (pace === 'focused' ? FOCUSED_FACTOR : 1)),
  )
  return {
    weeks,
    phases: withExactSum(weeks),
  }
}
