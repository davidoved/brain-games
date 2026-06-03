import BrainCard from './BrainCard'

const STEPS = [
  { name: '׳–׳”׳”', desc: '׳©׳™׳ ׳׳‘ ׳׳¡׳™׳׳ ׳™ ׳”׳’׳•׳£ ג€” ׳׳‘ ׳׳”׳™׳¨, ׳©׳¨׳™׳¨׳™׳ ׳׳×׳•׳—׳™׳', icon: 'ג ן¸' },
  { name: '׳¢׳¦׳•׳¨', desc: '׳§׳— ׳₪׳¡׳§ ׳–׳׳ ג€” 10 ׳ ׳©׳™׳׳•׳× ׳׳₪׳ ׳™ ׳×׳’׳•׳‘׳”', icon: 'ג¸ן¸' },
  { name: '׳‘׳“׳•׳§', desc: '׳׳” ׳‘׳׳׳× ׳¢׳™׳¦׳‘׳ ׳׳•׳×׳? ׳”׳׳ ׳–׳• ׳₪׳¨׳©׳ ׳•׳×?', icon: 'נ”' },
  { name: '׳‘׳—׳¨', desc: '׳‘׳—׳¨ ׳×׳’׳•׳‘׳” ׳׳›׳•׳•׳ ׳× ׳‘׳׳§׳•׳ ׳¨׳™׳׳§׳˜׳™׳‘׳™׳×', icon: 'ג…' },
]

export default function BrainAngerManagement() {
  return (
    <BrainCard
      title="׳ ׳™׳”׳•׳ ׳›׳¢׳¡׳™׳"
      subtitle="׳׳׳™׳’׳“׳׳” vs. ׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™"
      icon="נ˜₪"
      functions={STEPS}
      accent="secondary"
    />
  )
}
