import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Efficiency', desc: 'few active at once', result: 'energy saving', icon: 'נ’¡' },
  { name: 'Selectivity', desc: 'specific features', example: 'grandmother cell ג€” sparse', icon: 'נ‘µ' },
  { name: 'Dictionary', desc: 'basis set', example: 'V1 edge detectors', icon: 'נ“' },
  { name: 'Reconstruction', desc: 'linear combination', result: 'image from sparse', icon: 'נ–¼ן¸' },
  { name: 'Contrast', desc: 'sparse vs. dense', result: 'higher level = sparser', icon: 'ג–ן¸' },
]

export default function BrainSparseCoding() {
  return (
    <BrainCard
      title="Sparse Coding"
      subtitle="׳§׳™׳“׳•׳“ ׳“׳׳™׳ ג€” ׳™׳¢׳™׳׳•׳× ׳•׳¡׳₪׳¦׳™׳₪׳™׳•׳×"
      icon="נ¯"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
