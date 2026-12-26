import { voltageDividerText } from './definitions/voltage-divider/text'
import { ledResistorText } from './definitions/led-resistor/text'
import { rcFilterText } from './definitions/rc-filter/text'
import { adcResolutionText } from './definitions/adc-resolution/text'
import { timerPwmText } from './definitions/timer-pwm/text'
import { uartBaudText } from './definitions/uart-baud/text'
import { batteryLifeText } from './definitions/battery-life/text'
import { numberBaseText } from './definitions/number-base/text'
import { differentialDriveText } from './definitions/differential-drive/text'
import { chmodText } from './definitions/chmod/text'
import { complexityText } from './definitions/complexity/text'
import { bloomFilterText } from './definitions/bloom-filter/text'
import type { CalculatorCopy, CalculatorText } from './types'
import type { Locale } from '@/i18n/config'

/** Odvojeno od registra: tekst čita samo server, pa ne ulazi u JavaScript stranice. */
const TEXTS: Record<string, CalculatorText> = {
  'voltage-divider': voltageDividerText,
  'led-resistor': ledResistorText,
  'rc-filter': rcFilterText,
  'adc-resolution': adcResolutionText,
  'timer-pwm': timerPwmText,
  'uart-baud': uartBaudText,
  'battery-life': batteryLifeText,
  'number-base': numberBaseText,
  'differential-drive': differentialDriveText,
  chmod: chmodText,
  complexity: complexityText,
  'bloom-filter': bloomFilterText,
}

export const getCalculatorCopy = (slug: string, locale: Locale): CalculatorCopy => {
  const text = TEXTS[slug]
  if (!text) throw new Error(`Kalkulator "${slug}" nema tekst u texts.ts`)
  return text[locale]
}
