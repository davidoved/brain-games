import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'Mild', desc: '95-90% SpO2', effect: 'subtle ג€” ׳§׳©׳‘ ׳™׳¨׳•׳“', cause: 'altitude, sleep apnea', icon: 'נ˜¶' },
  { name: 'Moderate', desc: '90-80% SpO2', effect: 'impaired judgment ג€” ׳׳—׳©׳‘׳”', cause: 'COPD, pneumonia', icon: 'נ˜µ' },
  { name: 'Severe', desc: '<80% SpO2', effect: 'confusion, loss of consciousness', cause: 'drowning, choking', icon: 'ג ן¸' },
  { name: 'Altitude', desc: '4000m+ ג€” acute mountain sickness', effect: 'headache, cognitive ג†“', mechanism: 'hypoxia inducible factor', icon: 'נ”ן¸' },
  { name: 'Hyperbaric', desc: '100% O2 ג€” treatment', effect: 'recovery ג€” neurogenesis', use: 'TBI, stroke', icon: 'נ’¨' },
]

export default function BrainHypoxiaCognition() {
  return (
    <BrainCard
      title="׳—׳׳¦׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”"
      subtitle="׳”׳™׳₪׳•׳§׳¡׳™׳” ג€” ׳׳•׳— ׳‘׳׳™ ׳׳¡׳₪׳™׳§ ׳—׳׳¦׳"
      icon="נ«"
      functions={LEVELS}
      accent="warning"
    />
  )
}
