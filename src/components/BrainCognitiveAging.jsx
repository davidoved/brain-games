import BrainCard from './BrainCard'

const DOMAINS = [
  { name: '׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“', change: '-30%', desc: '׳™׳•׳×׳¨ ׳–׳׳ ׳׳—׳©׳•׳‘', compensate: '׳™׳•׳×׳¨ ׳ ׳™׳¡׳™׳•׳', icon: 'ג±ן¸' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', change: '-20%', desc: '׳§׳©׳” ׳™׳•׳×׳¨ ׳׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳›׳׳” ׳“׳‘׳¨׳™׳', compensate: '׳¨׳©׳™׳׳•׳×, ׳׳™׳¨׳’׳•׳', icon: 'נ“‹' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™', change: '-15%', desc: '׳©׳›׳—׳× ׳׳™׳¨׳•׳¢׳™׳ ׳—׳“׳©׳™׳', compensate: '׳׳‘׳ ׳”, ׳—׳–׳¨׳•׳×', icon: 'נ“–' },
  { name: '׳©׳₪׳”', change: '0%', desc: '׳׳•׳¦׳¨ ׳׳™׳׳™׳ ׳ ׳©׳׳¨ ׳׳• ׳’׳“׳', compensate: '׳ ׳™׳¡׳™׳•׳ ׳—׳™׳™׳', icon: 'נ—£ן¸' },
  { name: '׳—׳•׳›׳׳”', change: '+10%', desc: '׳×׳•׳‘׳ ׳•׳× ׳•׳©׳™׳₪׳•׳˜ ׳׳©׳×׳₪׳¨׳™׳', compensate: '׳§׳¨׳™׳¡׳˜׳׳™׳–׳¦׳™׳”', icon: 'נ’' },
  { name: '׳¨׳’׳©', change: '+15%', desc: '׳‘׳§׳¨׳” ׳¨׳’׳©׳™׳× ׳˜׳•׳‘׳” ׳™׳•׳×׳¨', compensate: '׳•׳™׳¡׳•׳× ׳׳•׳©׳׳', icon: 'נ˜' },
]

export default function BrainCognitiveAging() {
  return (
    <BrainCard
      title="׳”׳–׳“׳§׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×"
      subtitle="׳׳” ׳¢׳•׳׳” ׳•׳׳” ׳™׳•׳¨׳“?"
      icon="נ•°ן¸"
      functions={DOMAINS}
      accent="secondary"
    />
  )
}
