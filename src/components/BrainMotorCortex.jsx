import BrainCard from './BrainCard'

const AREAS = [
  { name: '׳™׳“', desc: '׳©׳׳™׳˜׳” ׳¢׳“׳™׳ ׳” ׳‘׳׳¦׳‘׳¢׳•׳×', icon: 'ג‹' },
  { name: '׳₪׳”', desc: '׳“׳™׳‘׳•׳¨, ׳‘׳׳™׳¢׳”, ׳”׳‘׳¢׳•׳×', icon: 'נ‘„' },
  { name: '׳¨׳’׳', desc: '׳”׳׳™׳›׳”, ׳¨׳™׳¦׳”, ׳©׳™׳•׳•׳™ ׳׳©׳§׳', icon: 'נ¦¶' },
  { name: '׳¢׳™׳', desc: '׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳׳”׳™׳¨׳•׳×', icon: 'נ‘ן¸' },
]

export default function BrainMotorCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™"
      subtitle="׳©׳׳™׳˜׳” ׳‘׳×׳ ׳•׳¢׳” ׳¨׳¦׳•׳ ׳™׳×"
      icon="נƒ"
      functions={AREAS}
      accent="accent"
    />
  )
}
