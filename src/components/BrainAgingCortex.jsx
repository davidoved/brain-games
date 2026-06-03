import BrainCard from './BrainCard'

const CHANGES = [
  { name: 'Volume', desc: 'shrinkage ג€” 0.5% / year', impact: 'cortical thinning', icon: 'נ“‰' },
  { name: 'White Matter', desc: 'integrity loss ג€” DTI', impact: 'slower processing', icon: 'נ§¬' },
  { name: 'Dopamine', desc: '20% decline ג€” receptors', impact: 'motivation ג†“', icon: 'נ˜' },
  { name: 'Inflammation', desc: 'microglia primed', impact: 'chronic low-grade', icon: 'נ”¥' },
  { name: 'Compensation', desc: 'bilateral activation', impact: 'HAROLD ג€” older brains', icon: 'נ”„' },
]

export default function BrainAgingCortex() {
  return (
    <BrainCard
      title="׳”׳–׳“׳§׳ ׳•׳× ׳§׳׳™׳₪׳×׳™׳×"
      subtitle="׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳¢׳ ׳”׳’׳™׳"
      icon="נ‘´"
      functions={CHANGES}
      accent="warning"
    />
  )
}
