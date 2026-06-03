import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'AP', desc: '׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”', speed: '~1m/s ׳¢׳“ 100m/s', icon: 'ג¡' },
  { name: 'Threshold', desc: '׳¡׳£ ׳”׳“׳׳§׳”', value: '-55mV', icon: 'נ¯' },
  { name: 'Na+', desc: '׳₪׳×׳™׳—׳× Na+', phase: 'depolarization', icon: 'נ”¼' },
  { name: 'K+', desc: '׳₪׳×׳™׳—׳× K+', phase: 'repolarization', icon: 'נ”½' },
  { name: 'AllOrNone', desc: '׳”׳›׳ ׳׳• ׳›׳׳•׳', rule: '׳׳¢׳ ׳¡׳£ = AP ׳׳׳', icon: 'ג…' },
]

export default function BrainActionPotential() {
  return (
    <BrainCard
      title="׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”"
      subtitle="׳”׳¡׳₪׳™׳§ ׳”׳׳•׳—׳™"
      icon="ג¡"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
