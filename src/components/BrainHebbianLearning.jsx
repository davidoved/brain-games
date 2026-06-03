import BrainCard from './BrainCard'

const RULES = [
  { name: 'Hebb', desc: 'fire together, wire together', classic: 'coincidence', icon: 'נ”—' },
  { name: 'Anti-Hebb', desc: 'anti-correlated', result: 'weaken', icon: 'נ’”' },
  { name: 'STDP', desc: 'causality matters', rule: 'pre before post = LTP', icon: 'ג°' },
  { name: 'BCM', desc: 'sliding threshold', dynamic: 'history dependent', icon: 'נ“' },
  { name: 'Oja', desc: 'stabilized Hebb', result: 'principal component', icon: 'נ“ˆ' },
]

export default function BrainHebbianLearning() {
  return (
    <BrainCard
      title="׳׳׳™׳“׳” ׳”׳‘׳‘׳™׳×"
      subtitle="׳—׳•׳§׳™׳ ׳©׳ ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×"
      icon="נ“"
      functions={RULES}
      accent="teal"
    />
  )
}
