import { useState } from 'react'
import { estimate, type Pace, type ProjectType } from './Estimator.utils'

export const useEstimator = () => {
  const [state, setState] = useState<{ type: ProjectType; features: string[]; pace: Pace }>({
    type: 'webapp',
    features: ['accounts', 'admin'],
    pace: 'standard',
  })
  return {
    ...state,
    ...estimate(state.type, state.features, state.pace),
    // Svaki tip ima svoje dodatke, pa promena tipa briše stari izbor.
    setType: (type: ProjectType) => setState((current) => ({ ...current, type, features: [] })),
    setPace: (pace: Pace) => setState((current) => ({ ...current, pace })),
    toggleFeature: (feature: string) =>
      setState((current) => ({
        ...current,
        features: current.features.includes(feature)
          ? current.features.filter((item) => item !== feature)
          : [...current.features, feature],
      })),
  }
}
