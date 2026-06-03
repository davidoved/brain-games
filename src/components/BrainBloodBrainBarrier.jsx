import BrainCard from './BrainCard'

const SUBSTANCES = [
  { name: '׳—׳׳¦׳', pass: true, how: '׳׳•׳׳¡ ׳‘׳׳™׳₪׳™׳“׳™׳ ג€” ׳¢׳•׳‘׳¨ ׳‘׳§׳׳•׳×', icon: 'נ’¨' },
  { name: '׳’׳׳•׳§׳•׳–', pass: true, how: 'GLUT1 ג€” ׳׳•׳‘׳™׳ ׳₪׳¢׳™׳', icon: 'נ¬' },
  { name: '׳§׳₪׳׳™׳', pass: true, how: '׳׳•׳׳§׳•׳׳” ׳§׳˜׳ ׳” ג€” ׳“׳™׳₪׳•׳–׳™׳”', icon: 'ג˜•' },
  { name: '׳׳׳›׳•׳”׳•׳', pass: true, how: '׳׳•׳׳¡ ׳‘׳׳™׳₪׳™׳“׳™׳ ג€” ׳¢׳•׳‘׳¨ ׳׳”׳¨', icon: 'נ·' },
  { name: '׳ ׳•׳’׳“׳™ ׳—׳™׳™׳“׳§׳™׳', pass: false, how: '׳׳•׳׳§׳•׳׳•׳× ׳’׳“׳•׳׳•׳× ג€” ׳ ׳—׳¡׳׳•׳×', icon: 'נ’' },
  { name: '׳—׳׳‘׳•׳ ׳™׳ ׳’׳“׳•׳׳™׳', pass: false, how: 'BBB ׳¡׳׳§׳˜׳™׳‘׳™׳× ׳׳׳•׳“', icon: 'נ§¬' },
]

export default function BrainBloodBrainBarrier() {
  return (
    <BrainCard
      title="BBB"
      subtitle="׳׳—׳¡׳•׳ ׳“׳-׳׳•׳— ג€” ׳׳” ׳¢׳•׳‘׳¨?"
      icon="נ›¡ן¸"
      functions={SUBSTANCES}
      accent="coral"
    />
  )
}
