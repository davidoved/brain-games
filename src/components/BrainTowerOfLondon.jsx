import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Planning', desc: '׳×׳›׳ ׳•׳ ׳׳¨׳׳©', need: '׳׳¡׳₪׳¨ ׳׳”׳׳›׳™׳', icon: 'נ§©' },
  { name: 'Moves', desc: '׳׳¡׳₪׳¨ ׳¦׳¢׳“׳™׳', difficulty: '3-7 ׳׳”׳׳›׳™׳', icon: 'נ”¢' },
  { name: 'Prefrontal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', role: '׳×׳›׳ ׳•׳ ׳•׳₪׳×׳¨׳•׳', icon: 'נ§ ' },
  { name: 'EF', desc: '׳×׳₪׳§׳•׳“׳™׳ ׳ ׳™׳”׳•׳׳™׳™׳', measured: 'planning, working memory', icon: 'ג¡' },
  { name: 'Schizophrenia', desc: '׳×׳›׳ ׳•׳ ׳׳§׳•׳™', finding: '׳™׳•׳×׳¨ ׳¦׳¢׳“׳™׳, ׳₪׳—׳•׳× ׳™׳¢׳™׳', icon: 'ג ן¸' },
]

export default function BrainTowerOfLondon() {
  return (
    <BrainCard
      title="Tower of London"
      subtitle="׳×׳›׳ ׳•׳ ׳׳•׳¨׳›׳‘ ג€” ׳‘׳“׳§׳•"
      icon="נ—ן¸"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
