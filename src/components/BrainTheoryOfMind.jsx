import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'ToM', desc: '׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳×', ability: '׳׳”׳‘׳™׳ ׳׳—׳©׳‘׳•׳× ׳׳—׳¨׳™׳', icon: 'נ‘¥' },
  { name: 'False', desc: 'False Belief Task', test: '׳”׳׳ ׳™׳׳“ ׳™׳•׳“׳¢ ׳׳” ׳™׳׳“ ׳׳—׳¨ ׳—׳•׳©׳‘?', icon: 'ג“' },
  { name: 'Development', desc: '׳׳×׳₪׳×׳—׳× ׳‘׳’׳™׳ 3-5', milestone: '׳׳‘׳™׳ ׳©׳׳—׳¨׳™׳ ׳™׳›׳•׳׳™׳ ׳׳˜׳¢׳•׳×', icon: 'נ§’' },
  { name: 'mPFC', desc: 'medial PFC + STS', role: '׳¡׳™׳׳•׳׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×', icon: 'נ§ ' },
  { name: 'Autism', desc: '׳׳•׳˜׳™׳–׳', finding: 'ToM ׳׳§׳•׳™׳”', icon: 'ג ן¸' },
]

export default function BrainTheoryOfMind() {
  return (
    <BrainCard
      title="׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳×"
      subtitle="׳׳”׳‘׳™׳ ׳׳” ׳׳—׳¨׳™׳ ׳—׳•׳©׳‘׳™׳"
      icon="נ‘¥"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
