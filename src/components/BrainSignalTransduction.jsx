import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Signal', desc: '׳×׳¢׳‘׳•׳¨׳× ׳׳•׳×׳•׳×', chain: 'receptor ג†’ second messenger ג†’ effector', icon: 'נ“¡' },
  { name: 'GPCR', desc: 'G-protein coupled', proportion: '40% ׳׳›׳ ׳”׳×׳¨׳•׳₪׳•׳×', icon: 'נ”—' },
  { name: 'cAMP', desc: 'cyclic AMP', role: 'second messenger ג€” ׳׳₪׳¢׳™׳ PKA', icon: 'נ’«' },
  { name: 'IP3DAG', desc: 'IP3 + DAG', role: 'Caֲ²ג÷ release + PKC', icon: 'ג¡' },
  { name: 'Cascades', desc: '׳׳¡׳׳•׳׳™׳ ׳׳“׳¨׳’׳×׳™׳™׳', effect: '׳׳’׳‘׳¨׳™׳ + ׳׳“׳™׳™׳§׳™׳', icon: 'נ”„' },
]

export default function BrainSignalTransduction() {
  return (
    <BrainCard
      title="׳×׳¢׳‘׳•׳¨׳× ׳׳•׳×׳•׳×"
      subtitle="׳׳§׳׳˜ ׳׳׳₪׳§׳˜"
      icon="נ“¡"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
