import BrainCard from './BrainCard'

const SENSES = [
  { name: '׳¨׳׳™׳™׳”', route: 'LGN ג†’ ׳§׳׳™׳₪׳” ׳¨׳§׳×׳™׳×', role: '׳׳¢׳‘׳“ ׳•׳׳¡׳ ׳ ׳’׳™׳¨׳•׳™׳™׳ ׳—׳–׳•׳×׳™׳™׳', icon: 'נ‘ן¸' },
  { name: '׳©׳׳™׳¢׳”', route: 'MGN ג†’ ׳§׳׳™׳₪׳” ׳©׳׳™׳¢׳×׳™׳×', role: '׳׳¢׳‘׳“ ׳¦׳׳™׳׳™׳ ׳•׳×׳“׳¨׳™׳', icon: 'נ‘‚' },
  { name: '׳׳™׳©׳•׳©', route: 'VPL ג†’ ׳§׳׳™׳₪׳” ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™׳×', role: '׳׳¢׳‘׳“ ׳׳’׳¢, ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳›׳׳‘', icon: 'ג‹' },
  { name: '׳˜׳¢׳', route: 'VPM ג†’ ׳§׳׳™׳₪׳” ׳˜׳¢׳', role: '׳׳¢׳‘׳“ ׳˜׳¢׳׳™׳ ׳•׳׳¨׳§׳׳™׳', icon: 'נ‘…' },
]

export default function BrainThalamus() {
  return (
    <BrainCard
      title="׳×׳׳׳•׳¡"
      subtitle="׳©׳¢׳¨ ׳”׳׳•׳— ג€” ׳׳¢׳‘׳™׳¨ ׳—׳•׳©׳™׳ ׳׳§׳׳™׳₪׳”"
      icon="נ‰"
      functions={SENSES}
      accent="teal"
    />
  )
}
