import { voltageDivider } from './definitions/voltage-divider/logic'
import { ledResistor } from './definitions/led-resistor/logic'
import { rcFilter } from './definitions/rc-filter/logic'
import { adcResolution } from './definitions/adc-resolution/logic'
import { timerPwm } from './definitions/timer-pwm/logic'
import { uartBaud } from './definitions/uart-baud/logic'
import { batteryLife } from './definitions/battery-life/logic'
import { numberBase } from './definitions/number-base/logic'
import { differentialDrive } from './definitions/differential-drive/logic'
import { chmod } from './definitions/chmod/logic'
import { complexity } from './definitions/complexity/logic'
import { bloomFilter } from './definitions/bloom-filter/logic'
import type { CalculatorLogic } from './types'

/**
 * Registar: jedino mesto koje zna za sve kalkulatore. Nov kalkulator = nov folder + red ovde
 * i u `texts.ts`; stranice i sitemap ga pokupe sami.
 */
export const CALCULATORS = [
  voltageDivider,
  ledResistor,
  rcFilter,
  adcResolution,
  timerPwm,
  uartBaud,
  batteryLife,
  numberBase,
  differentialDrive,
  chmod,
  complexity,
  bloomFilter,
] as const satisfies readonly CalculatorLogic[]

export const getCalculator = (slug: string): CalculatorLogic | undefined =>
  CALCULATORS.find((calculator) => calculator.slug === slug)
