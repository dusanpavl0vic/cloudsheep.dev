import type { Locale, Localized } from './config'
import { en, type Dictionary } from './dictionaries/en'
import { sr } from './dictionaries/sr'

const DICTIONARIES: Localized<Dictionary> = { en, sr }

/** Zove se samo iz serverskih komponenti, pa rečnik ne ulazi u JavaScript stranice. */
export const getDictionary = (locale: Locale): Dictionary => DICTIONARIES[locale]

export type { Dictionary }
export * from './config'
export * from './plural'
