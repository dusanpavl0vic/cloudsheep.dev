export const NEEDS = ['web', 'embedded', 'linux', 'robotics', 'algorithms', 'other'] as const
export const STAGES = ['idea', 'spec', 'prototype', 'live'] as const
export const LAUNCHES = ['asap', 'quarter', 'half', 'flexible'] as const
const CALL_HOURS = ['10:00', '13:00', '16:00'] as const
const CALL_DAYS = 3

export type Need = (typeof NEEDS)[number]
export type Stage = (typeof STAGES)[number]
export type Launch = (typeof LAUNCHES)[number]

export interface Brief {
  need: Need | null
  stage: Stage | null
  launch: Launch | null
  name: string
  message: string
  call: string
}

export const EMPTY_BRIEF: Brief = {
  need: null,
  stage: null,
  launch: null,
  name: '',
  message: '',
  call: '',
}

export type Step = 1 | 2 | 3
export type StepError = 'need' | 'plan' | 'details'

/** Vraća grešku za korak ili `null` kad može dalje. */
export const checkStep = (step: Step, brief: Brief): StepError | null => {
  if (step === 1) return brief.need ? null : 'need'
  if (step === 2) return brief.stage && brief.launch ? null : 'plan'
  return brief.name.trim() && brief.message.trim() ? null : 'details'
}

export interface CallDay {
  label: string
  slots: { label: string; value: string }[]
}

/** Sledeća tri radna dana, računajući od sutra. */
export const nextCallDays = (from: Date, intlLocale: string): CallDay[] => {
  const days: CallDay[] = []
  for (let offset = 1; days.length < CALL_DAYS; offset++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset)
    if (date.getDay() === 0 || date.getDay() === 6) continue
    const label = date.toLocaleDateString(intlLocale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
    days.push({
      label,
      slots: CALL_HOURS.map((hour) => ({ label: hour, value: `${label}, ${hour} CET` })),
    })
  }
  return days
}

/** `mailto:` traži `%0D%0A` za nov red (RFC 6068). */
export const mailtoHref = (to: string, subject: string, body: string): string =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replaceAll('\n', '\r\n'))}`
