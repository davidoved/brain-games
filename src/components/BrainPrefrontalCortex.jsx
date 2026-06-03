import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳‘׳§׳¨׳” ׳¨׳’׳©׳™׳×', desc: '׳׳¢׳›׳‘ ׳×׳’׳•׳‘׳•׳× ׳׳™׳׳₪׳•׳׳¡׳™׳‘׳™׳•׳×', icon: 'נ§˜' },
  { name: '׳×׳›׳ ׳•׳ ׳׳•׳¨׳›׳‘', desc: '׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳•׳¦׳¢׳“׳™׳ ׳§׳“׳™׳׳”', icon: 'נ“‹' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', desc: '׳׳—׳–׳™׳§ ׳׳™׳“׳¢ ׳–׳׳ ׳™ ׳₪׳¢׳™׳', icon: 'נ§ ' },
  { name: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', desc: '׳׳¢׳‘׳¨ ׳‘׳™׳ ׳׳©׳™׳׳•׳×', icon: 'נ”„' },
  { name: '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', desc: '׳ ׳™׳×׳•׳— ׳¢׳׳•׳™׳•׳× ׳•׳×׳•׳¢׳׳•׳×', icon: 'ג–ן¸' },
]

export default function BrainPrefrontalCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳•׳ ׳˜׳׳™"
      subtitle="׳”׳׳ ׳”׳ ׳©׳ ׳”׳׳•׳—"
      icon="נ¯"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
