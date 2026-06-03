import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Appetite', desc: '׳×׳™׳׳‘׳•׳ ג€” hunger', role: 'NPY/AgRP neurons stimulate eating', icon: 'נ”' },
  { name: 'Satiety', desc: '׳©׳•׳‘׳¢ ג€” POMC', role: '־±-MSH suppresses appetite', icon: 'נ›‘' },
  { name: 'Leptin', desc: '׳׳₪׳˜׳™׳ ג€” receptor', role: 'detects body fat signals', icon: 'נ“¡' },
  { name: 'GH', desc: '׳”׳•׳¨׳׳•׳ ׳’׳“׳™׳׳” ג€” release', role: 'GHRH neurons stimulate pituitary', icon: 'נ“ˆ' },
  { name: 'BloodBrain', desc: 'BBB ג€” circumventricular', role: 'lies outside blood-brain barrier', icon: 'נ§±' },
]

export default function BrainArcuateNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳§׳©׳×׳™"
      subtitle="Arcuate Nucleus ג€” ׳”׳׳×׳’ ׳©׳ ׳”׳×׳™׳׳‘׳•׳ ׳•׳”׳©׳•׳‘׳¢."
      icon="נ½ן¸"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
