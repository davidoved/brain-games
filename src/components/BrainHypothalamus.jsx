import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳¨׳¢׳‘ ׳•׳©׳•׳‘׳¢', desc: '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳׳ ׳¨׳’׳™׳” ג€” ׳׳₪׳˜׳™׳, ׳’׳¨׳׳™׳', icon: 'נ½ן¸' },
  { name: '׳˜׳׳₪׳¨׳˜׳•׳¨׳”', desc: '׳©׳׳™׳¨׳” ׳¢׳ 37ֲ°C ג€” ׳”׳–׳¢׳”/׳§׳•׳¨', icon: 'נ¡ן¸' },
  { name: '׳©׳™׳ ׳”-׳¢׳¨׳ ׳•׳×', desc: 'SCN ג€” ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳׳¨׳›׳–׳™', icon: 'ג°' },
  { name: '׳׳—׳¥ ׳“׳', desc: '׳‘׳§׳¨׳” ׳¢׳ ׳§׳¦׳‘ ׳׳‘ ׳•׳›׳׳™ ׳“׳', icon: 'נ’“' },
  { name: '׳”׳×׳ ׳”׳’׳•׳× ׳׳™׳ ׳™׳×', desc: '׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳“׳—׳₪׳™׳', icon: 'ג₪ן¸' },
  { name: '׳¨׳’׳©', desc: '׳׳¢׳•׳¨׳‘ ׳‘׳×׳’׳•׳‘׳•׳× ׳¨׳’׳©׳™׳•׳×', icon: 'נ˜' },
]

export default function BrainHypothalamus() {
  return (
    <BrainCard
      title="׳”׳™׳₪׳•׳×׳׳׳•׳¡"
      subtitle="׳׳¨׳›׳– ׳”׳‘׳§׳¨׳” ׳”׳‘׳™׳•׳׳•׳’׳™"
      icon="ג–ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
