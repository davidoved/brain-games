import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Source', desc: '׳׳”׳™׳›׳ ׳™׳“׳¢׳×׳™?', example: '׳׳™ ׳׳׳¨? ׳׳™׳₪׳” ׳¨׳׳™׳×׳™?', icon: 'נ“' },
  { name: 'Context', desc: '׳–׳™׳›׳¨׳•׳ ׳”׳§׳©׳¨', types: '׳–׳׳, ׳׳§׳•׳, ׳׳¦׳‘ ׳¨׳’׳©׳™', icon: 'נ¯' },
  { name: 'Frontal', desc: 'PFC', role: '׳׳§׳•׳¨ + reality monitoring', icon: 'נ§ ' },
  { name: 'Aging', desc: '׳™׳¨׳™׳“׳” ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨', effect: 'source worse than content', icon: 'נ‘´' },
  { name: 'False', desc: 'source monitoring errors', result: 'false memory', icon: 'ג ן¸' },
]

export default function BrainSourceMemory() {
  return (
    <BrainCard
      title="Source Memory"
      subtitle="׳׳”׳™׳›׳ ׳™׳“׳¢׳×׳™?"
      icon="נ“"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
