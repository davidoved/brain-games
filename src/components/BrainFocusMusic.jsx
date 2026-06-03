import BrainCard from './BrainCard'

const TRACKS = [
  { name: '׳‘׳˜׳ 40Hz', freq: 40, desc: '׳’׳׳™ ׳‘׳˜׳ ׳׳¨׳™׳›׳•׳– ׳•׳§׳©׳‘ ׳׳×׳׳©׳', color: '#2ec4b6' },
  { name: '׳׳׳₪׳ 10Hz', freq: 10, desc: '׳’׳׳™ ׳׳׳₪׳ ׳׳¨׳’׳™׳¢׳” ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×', color: '#7C4DFF' },
  { name: '׳×׳˜׳ 6Hz', freq: 6, desc: '׳’׳׳™ ׳×׳˜׳ ׳׳׳“׳™׳˜׳¦׳™׳” ׳•׳–׳™׳›׳¨׳•׳', color: '#00C853' },
  { name: '׳₪׳¡׳׳•׳“׳•-׳“׳׳×׳', freq: 2, desc: '׳×׳“׳¨ ׳ ׳׳•׳ ׳׳¢׳•׳׳§ ׳©׳™׳ ׳”', color: '#FF6B35' },
]

export default function BrainFocusMusic() {
  return (
    <BrainCard
      title="נ§ ׳׳•׳–׳™׳§׳× ׳¨׳™׳›׳•׳– ׳׳•׳—׳™׳×"
      subtitle=""
      icon="נ§ "
      functions={TRACKS}
      accent="accent"
    />
  )
}
