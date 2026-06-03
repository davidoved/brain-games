import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Vision', desc: '׳¨׳׳™׳™׳” ג€” relay', role: 'thalamic relay for retinal input', icon: 'נ‘ן¸' },
  { name: 'Layers', desc: '׳©׳›׳‘׳•׳× ג€” 6 layers', role: 'magno/parvocellular segregation', icon: 'נ¥' },
  { name: 'Retina', desc: '׳¨׳©׳×׳™׳× ג€” ganglion cells', role: 'receives optic tract fibers', icon: 'נ•¸ן¸' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” V1 projection', role: 'projects via optic radiations', icon: 'נ§ ' },
  { name: 'Blindsight', desc: '׳¢׳™׳•׳•׳¨׳•׳ ג€” residual', role: 'LGN damage ג†’ cortical blindness', icon: 'נ‘' },
]

export default function BrainLateralGeniculateBody() {
  return (
    <BrainCard
      title="׳”׳’׳•׳£ ׳”׳‘׳¨׳›׳™ ׳”׳¦׳“׳™"
      subtitle="LGN ג€” ׳×׳—׳ ׳× ׳”׳׳¢׳‘׳¨ ׳”׳¨׳׳™׳™׳×׳™׳× ׳©׳ ׳”׳×׳׳׳•׳¡."
      icon="נ‘ן¸"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
