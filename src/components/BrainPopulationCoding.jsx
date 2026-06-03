import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Distributed', desc: 'many neurons, weak', advantage: 'robust, redundant', icon: 'נ' },
  { name: 'Tuning Curve', desc: 'preferred stimulus', example: 'orientation, direction', icon: 'נ“' },
  { name: 'Vector Average', desc: 'population vector', use: 'motor cortex direction', icon: 'ג¡ן¸' },
  { name: 'Maximum Likelihood', desc: 'optimal decoding', use: 'Bayesian inference', icon: 'נ¯' },
  { name: 'Correlation', desc: 'noise correlation', effect: 'limits information', icon: 'נ”—' },
]

export default function BrainPopulationCoding() {
  return (
    <BrainCard
      title="Population Coding"
      subtitle="׳§׳™׳“׳•׳“ ׳׳•׳›׳׳•׳¡׳™׳™׳” ג€” ׳™׳—׳“ ׳—׳–׳§׳™׳"
      icon="נ‘¥"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
