import { ok, type CalculatorLogic } from '../../types'

export const differentialDrive: CalculatorLogic = {
  slug: 'differential-drive',
  category: 'robotics',
  glyph: 'robot',
  fields: [
    { id: 'linear', initial: 0.5, unit: 'm/s' },
    { id: 'angular', initial: 1, unit: 'rad/s' },
    { id: 'radius', initial: 33, unit: 'mm', min: 0, exclusive: true },
    { id: 'track', initial: 160, unit: 'mm', min: 0, exclusive: true },
  ],
  formula: ['vL = v − ω · L / 2', 'vR = v + ω · L / 2', 'n = 60 · v / (2π · r)'],
  compute: ({ linear = 0, angular = 0, radius = 1, track = 1 }) => {
    const half = (angular * track) / 1e3 / 2
    const rpm = (speed: number) => (speed * 60) / (2 * Math.PI * (radius / 1e3))
    return ok([
      { id: 'left', value: rpm(linear - half), unit: 'rpm', digits: 1 },
      { id: 'right', value: rpm(linear + half), unit: 'rpm', digits: 1 },
      { id: 'leftSpeed', value: linear - half, unit: 'm/s', digits: 3 },
      { id: 'rightSpeed', value: linear + half, unit: 'm/s', digits: 3 },
      angular === 0
        ? { id: 'turn', message: 'straight' }
        : { id: 'turn', value: Math.abs(linear / angular), unit: 'm', digits: 3 },
    ])
  },
}
