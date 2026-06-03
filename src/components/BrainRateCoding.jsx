import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Frequency', desc: 'Hz = stimulus strength', range: '0-200 Hz', icon: 'נ“ˆ' },
  { name: 'Saturation', desc: 'max firing rate', limit: 'refractory period', icon: 'נ›‘' },
  { name: 'Adaptation', desc: 'rate decreases over time', cause: 'ion channel inactivation', icon: 'נ“‰' },
  { name: 'Contrast', desc: 'background subtraction', result: 'relative not absolute', icon: 'ג–ן¸' },
  { name: 'Population', desc: 'average across neurons', advantage: 'smoother, more info', icon: 'נ‘¥' },
]

export default function BrainRateCoding() {
  return (
    <BrainCard
      title="Rate Coding"
      subtitle="׳§׳™׳“׳•׳“ ׳׳₪׳™ ׳×׳“׳™׳¨׳•׳×"
      icon="נ“"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
