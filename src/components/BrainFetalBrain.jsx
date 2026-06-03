import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Weeks', desc: '׳”׳×׳₪׳×׳—׳•׳× ׳¢׳•׳‘׳¨׳™׳×', timeline: '3 ׳©׳‘׳•׳¢׳•׳× ג€” tube ג†’ 40 ג€” ׳׳•׳— ׳©׳׳', icon: 'נ₪°' },
  { name: 'NeuralTube', desc: '׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™', formation: 'neurulation ג€” ׳©׳‘׳•׳¢ 3-4', icon: 'נ§¬' },
  { name: 'Proliferation', desc: '׳”׳×׳׳—׳•׳× ׳×׳׳™׳', rate: '250,000 neurons/minute', icon: 'נ§ ' },
  { name: 'Migration', desc: '׳ ׳“׳™׳“׳” ׳§׳•׳¨׳˜׳™׳§׳׳™׳×', layers: '6 ׳©׳›׳‘׳•׳× ג€” inside-out', icon: 'נ“¶' },
  { name: 'Teratogens', desc: '׳—׳•׳׳¨׳™׳ ׳׳¡׳•׳›׳ ׳™׳', examples: '׳׳׳›׳•׳”׳•׳, Zika', icon: 'ג ן¸' },
]

export default function BrainFetalBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳¢׳•׳‘׳¨׳™"
      subtitle="׳”׳×׳—׳׳” ג€” 9 ׳—׳•׳“׳©׳™׳ ׳©׳ ׳₪׳׳"
      icon="נ₪°"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
