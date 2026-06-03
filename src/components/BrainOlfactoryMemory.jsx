import BrainCard from './BrainCard'

const SCENTS = [
  { name: '׳§׳₪׳”', memory: '׳‘׳•׳§׳¨, ׳¢׳™׳¨׳ ׳•׳×, ׳ ׳•׳—׳•׳×', color: '#8B4513' },
  { name: '׳׳™׳׳•׳', memory: '׳—׳“׳•׳×, ׳ ׳™׳§׳™׳•׳, ׳§׳™׳¥', color: '#FFD700' },
  { name: '׳•׳•׳ ׳™׳', memory: '׳‘׳™׳©׳•׳, ׳—׳׳™׳׳•׳×, ׳™׳׳“׳•׳×', color: '#F3E5AB' },
  { name: '׳¢׳¥ ׳׳•׳¨׳', memory: '׳˜׳‘׳¢, ׳—׳•׳₪׳©׳”, ׳¨׳•׳’׳¢', color: '#228B22' },
  { name: '׳׳ ׳˜׳”', memory: '׳¨׳¢׳ ׳ ׳•׳×, ׳§׳¨׳™׳¨׳•׳×, ׳¨׳™׳›׳•׳–', color: '#00FF7F' },
]

export default function BrainOlfactoryMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳¨׳™׳—"
      subtitle="׳”׳¨׳™׳— ׳”׳“׳¨׳ ׳”׳™׳©׳™׳¨׳” ׳‘׳™׳•׳×׳¨ ׳׳׳•׳—"
      icon="נ‘ƒ"
      functions={SCENTS}
      accent="primary"
    />
  )
}
