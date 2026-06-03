import BrainCard from './BrainCard'

const HORMONES = [
  { name: 'Cortisol', desc: 'stress ג€” acute vs chronic', effect: 'acute: focus | chronic: damage', icon: 'ג¡' },
  { name: 'Estrogen', desc: 'protective ג€” pre-menopause', effect: 'memory, plasticity', icon: 'ג™€ן¸' },
  { name: 'Testosterone', desc: 'spatial, risk', effect: 'aggression, confidence', icon: 'ג™‚ן¸' },
  { name: 'Thyroid', desc: 'T3/T4 ג€” metabolism', effect: 'hypo: depression, slow', icon: 'נ¦‹' },
  { name: 'Growth Hormone', desc: 'IGF-1 ג€” repair', effect: 'sleep, exercise ג†‘', icon: 'נ±' },
]

export default function BrainHormonesCognition() {
  return (
    <BrainCard
      title="׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”"
      subtitle="׳›׳™׳׳™׳” ׳—׳™׳¦׳•׳ ׳™׳× ג€” ׳”׳©׳₪׳¢׳” ׳₪׳ ׳™׳׳™׳×"
      icon="נ§×"
      functions={HORMONES}
      accent="success"
    />
  )
}
