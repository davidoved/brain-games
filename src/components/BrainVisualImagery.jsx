import BrainCard from './BrainCard'

const SCENES = [
  { name: '׳©׳§׳™׳¢׳” ׳¢׳ ׳”׳™׳', desc: '׳“׳׳™׳™׳ ׳©׳׳™׳™׳ ׳›׳×׳•׳׳™׳, ׳’׳׳™׳ ׳¨׳›׳™׳, ׳¨׳•׳— ׳§׳׳”', color: '#f59e0b' },
  { name: '׳™׳¢׳¨ ׳׳—׳¨׳™ ׳’׳©׳', desc: '׳“׳׳™׳™׳ ׳˜׳™׳₪׳•׳× ׳¢׳ ׳¢׳׳™׳, ׳¨׳™׳— ׳׳“׳׳”, ׳©׳§׳˜', color: '#10b981' },
  { name: '׳₪׳¡׳’׳× ׳”׳¨', desc: '׳“׳׳™׳™׳ ׳©׳׳’ ׳׳‘׳, ׳׳•׳•׳™׳¨ ׳“׳׳™׳, ׳ ׳•׳£ ׳׳™׳ ׳¡׳•׳₪׳™', color: '#2ec4b6' },
  { name: '׳’׳ ׳₪׳¨׳—׳™׳', desc: '׳“׳׳™׳™׳ ׳¦׳‘׳¢׳™׳, ׳¨׳™׳—׳•׳×, ׳¦׳™׳•׳¦׳™ ׳¦׳™׳₪׳•׳¨׳™׳', color: '#ec4899' },
]

export default function BrainVisualImagery() {
  return (
    <BrainCard
      title="׳“׳׳™׳•׳ ׳—׳–׳•׳×׳™"
      subtitle=""
      icon="נ¨"
      functions={SCENES}
      accent="accent"
    />
  )
}
