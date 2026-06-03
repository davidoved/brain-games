import BrainCard from './BrainCard'

const FOODS = [
  { name: '׳™׳•׳’׳•׳¨׳˜ ׳₪׳¨׳•׳‘׳™׳•׳˜׳™', desc: '+׳—׳™׳™׳“׳§׳™׳ ׳˜׳•׳‘׳™׳', role: '׳׳™׳§׳¨׳•׳‘׳™׳•׳', icon: 'נ¦ ' },
  { name: '׳¡׳™׳‘׳™׳ ׳×׳–׳•׳ ׳×׳™׳™׳', desc: '+׳“׳™׳׳˜׳” ׳׳׳•׳—', role: '׳×׳–׳•׳ ׳” ׳ ׳›׳•׳ ׳”', icon: 'נ¾' },
  { name: '׳“׳’׳™׳ ׳©׳׳ ׳•׳ ׳™׳™׳', desc: '+׳׳•׳׳’׳” 3', role: 'DHA ׳׳׳•׳—', icon: 'נ' },
  { name: '׳׳–׳•׳ ׳׳¢׳•׳‘׳“', desc: '-׳“׳׳§׳×', role: '׳”׳©׳₪׳¢׳” ׳©׳׳™׳׳™׳×', icon: 'ג ן¸' },
  { name: '׳¡׳•׳›׳¨ ׳¨׳‘', desc: '-׳׳™׳§׳¨׳•׳‘׳™׳•׳', role: '׳ ׳–׳§ ׳׳׳¢׳™׳™׳', icon: 'נ«' },
  { name: '׳¦׳•׳ ׳§׳¦׳¨', desc: '+autophagy', role: '׳ ׳™׳§׳•׳™ ׳×׳׳™׳', icon: 'ג±ן¸' },
]

export default function BrainGutBrainAxis() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ ׳”׳׳¢׳™׳™׳-׳׳•׳—"
      subtitle="׳”׳׳¢׳™׳™׳ ׳”׳ ׳׳•׳— ׳©׳ ׳™"
      icon="נ¦ "
      functions={FOODS}
      accent="success"
    />
  )
}
