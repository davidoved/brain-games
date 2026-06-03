import BrainCard from './BrainCard'

const METHODS = [
  { name: 'GCaMP', desc: 'calcium indicator', mechanism: 'fluorescence ג†‘ with Ca2+', icon: 'נ’¡' },
  { name: 'Two-Photon', desc: 'deep imaging', depth: 'up to 1mm', icon: 'נ”¬' },
  { name: 'Miniscope', desc: 'head-mounted', use: ' freely moving animals', icon: 'נ“¹' },
  { name: 'Widefield', desc: 'macroscopic', use: 'cortical dynamics', icon: 'נ' },
  { name: 'Limit', desc: 'slow ג€” ms', tradeoff: 'not spike timing', icon: 'ג±ן¸' },
]

export default function BrainCalciumImaging() {
  return (
    <BrainCard
      title="׳“׳™׳׳•׳× ׳¡׳™׳“׳"
      subtitle="׳¨׳׳™׳™׳× ׳₪׳¢׳™׳׳•׳× ג€” ׳׳ ׳—׳©׳׳"
      icon="נ’¡"
      functions={METHODS}
      accent="success"
    />
  )
}
