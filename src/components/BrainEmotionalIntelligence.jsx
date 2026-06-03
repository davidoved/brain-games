import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Self-Awareness', desc: '׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×', role: 'recognize emotions', icon: 'נ”' },
  { name: 'Self-Regulation', desc: '׳•׳™׳¡׳•׳× ׳¢׳¦׳׳™', role: 'manage impulses', icon: 'ג–ן¸' },
  { name: 'Empathy', desc: '׳׳׳₪׳×׳™׳”', role: 'mirror neurons', icon: 'נ₪' },
  { name: 'Social Skills', desc: '׳׳™׳•׳׳ ׳•׳™׳•׳× ׳—׳‘׳¨׳×׳™׳•׳×', role: 'build networks', icon: 'נ—£ן¸' }
]

export default function BrainEmotionalIntelligence() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳×"
      subtitle="׳”׳‘׳ ׳” ׳•׳ ׳™׳”׳•׳ ׳¨׳’׳©׳•׳×."
      icon="נ’"
      functions={ITEMS}
      accent="warning"
    />
  )
}
