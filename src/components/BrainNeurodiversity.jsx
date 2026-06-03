import BrainCard from './BrainCard'

const TYPES = [
  { name: 'ADHD', strength: '׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳—׳©׳™׳‘׳” ׳׳—׳•׳¥ ׳׳§׳•׳₪׳¡׳”', challenge: '׳¨׳™׳›׳•׳– ׳׳׳•׳©׳, ׳¡׳“׳¨', icon: 'נ§©' },
  { name: '׳”׳₪׳¨׳¢׳” ׳¢׳ ׳”׳¡׳₪׳§׳˜׳¨׳•׳ ׳”׳׳•׳˜׳™׳¡׳˜׳™', strength: '׳×׳©׳•׳׳× ׳׳‘ ׳׳₪׳¨׳˜׳™׳, ׳–׳™׳›׳¨׳•׳', challenge: '׳×׳§׳©׳•׳¨׳× ׳—׳‘׳¨׳×׳™׳×, ׳’׳׳™׳©׳•׳×', icon: 'נ¨' },
  { name: '׳“׳™׳¡׳׳§׳¡׳™׳”', strength: '׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳×, ׳™׳¦׳™׳¨׳×׳™׳•׳×', challenge: '׳§׳¨׳™׳׳”, ׳›׳×׳™׳‘׳”', icon: 'נ”„' },
  { name: '׳“׳™׳¡׳₪׳¨׳§׳¡׳™׳”', strength: '׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×, ׳¡׳™׳‘׳•׳׳×', challenge: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳׳•׳˜׳•׳¨׳™׳×', icon: 'נ¯' },
]

export default function BrainNeurodiversity() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳’׳™׳•׳•׳"
      subtitle="׳›׳ ׳׳•׳— ׳©׳•׳ ׳” ג€” ׳•׳–׳” ׳‘׳¡׳“׳¨"
      icon="נˆ"
      functions={TYPES}
      accent="teal"
    />
  )
}
