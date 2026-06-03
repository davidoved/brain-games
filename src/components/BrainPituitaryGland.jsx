import BrainCard from './BrainCard'

const HORMONES = [
  { name: 'GH', desc: '׳’׳“׳™׳׳” ׳•׳×׳™׳§׳•׳ ׳¨׳§׳׳•׳×', target: '׳’׳•׳£ ׳›׳•׳׳•', icon: 'נ±' },
  { name: 'ACTH', desc: '׳׳₪׳¢׳™׳ ׳§׳•׳¨׳˜׳™׳–׳•׳', target: '׳‘׳׳•׳˜׳•׳× ׳™׳•׳×׳¨׳×', icon: 'ג¡' },
  { name: 'TSH', desc: '׳׳₪׳¢׳™׳ ׳×׳™׳¨׳•׳׳™׳“', target: '׳‘׳׳•׳˜׳× ׳”׳×׳™׳¨׳•׳׳™׳“', icon: 'נ¡ן¸' },
  { name: 'FSH/LH', desc: '׳”׳•׳¨׳׳•׳ ׳™ ׳¨׳‘׳™׳™׳”', target: '׳‘׳׳•׳˜׳•׳× ׳׳™׳', icon: 'ג₪ן¸' },
  { name: '׳₪׳¨׳•׳׳§׳˜׳™׳', desc: '׳™׳™׳¦׳•׳¨ ׳—׳׳‘', target: '׳©׳“', icon: 'נ¥›' },
  { name: '׳•׳§׳¡׳•׳₪׳¨׳¡׳™׳', desc: '׳©׳׳™׳¨׳” ׳¢׳ ׳׳™׳', target: '׳›׳׳™׳•׳×', icon: 'נ’§' },
]

export default function BrainPituitaryGland() {
  return (
    <BrainCard
      title="׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳—"
      subtitle="׳”׳‘׳׳•׳˜׳” ׳”׳¨׳׳©׳™׳× ג€” ׳׳₪׳§׳—׳× ׳¢׳ ׳›׳•׳׳"
      icon="נ›ן¸"
      functions={HORMONES}
      accent="teal"
    />
  )
}
