import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Pleasure', desc: '׳׳¢׳’׳ ׳”׳”׳ ׳׳”', core: 'VTA ג†’ NAc ג†’ PFC', icon: 'נ˜' },
  { name: 'Dopamine', desc: '׳“׳•׳₪׳׳™׳', role: 'wanting, not liking', icon: 'ג¡' },
  { name: 'Opioids', desc: '׳׳•׳₪׳™׳׳˜׳™׳ ׳₪׳ ׳™׳׳™׳™׳', role: 'liking ג€” ׳׳ ׳“׳•׳¨׳₪׳™׳ ׳™׳', icon: 'נ’' },
  { name: 'Addiction', desc: '׳”׳×׳׳›׳¨׳•׳×', hijack: 'wanting system', icon: 'נ”¥' },
  { name: 'Anhedonia', desc: '׳׳ hed׳•׳ ׳™׳”', definition: '׳׳™-׳™׳›׳•׳׳× ׳׳—׳•׳•׳× ׳”׳ ׳׳”', icon: 'ג ן¸' },
]

export default function BrainPleasureCircuit() {
  return (
    <BrainCard
      title="׳׳¢׳’׳ ׳”׳”׳ ׳׳”"
      subtitle="׳”׳׳•׳— ׳©׳¨׳•׳¦׳” ׳•׳׳•׳”׳‘"
      icon="נ˜"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
