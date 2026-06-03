import BrainCard from './BrainCard'

const CELLS = [
  { name: '׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳', count: '40 ׳׳™׳׳™׳׳¨׳“', func: '׳×׳׳™׳›׳” ׳•׳×׳–׳•׳ ׳” ׳׳ ׳•׳™׳¨׳•׳ ׳™׳', color: '#f59e0b', ratio: 40 },
  { name: '׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳', count: '5 ׳׳™׳׳™׳׳¨׳“', func: '׳™׳™׳¦׳•׳¨ ׳׳™׳׳׳™׳', color: '#10b981', ratio: 15 },
  { name: '׳׳™׳§׳¨׳•׳’׳׳™׳”', count: '10 ׳׳™׳׳™׳׳¨׳“', func: '׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳”׳׳•׳—׳™׳×', color: '#ef4444', ratio: 10 },
  { name: '׳׳₪׳ ׳“׳™׳׳׳™׳•׳×', count: '׳׳™׳׳™׳•׳ ׳™׳', func: '׳™׳™׳¦׳•׳¨ ׳ ׳•׳–׳ ׳”׳׳•׳—', color: '#6366f1', ratio: 5 },
]

export default function BrainGlialCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳’׳׳™׳”"
      subtitle="׳”׳×׳•׳׳›׳™׳ ׳©׳ ׳”׳׳•׳— ג€” 50% ׳׳׳¡׳× ׳”׳׳•׳—"
      icon="נ”¬"
      functions={CELLS}
      accent="success"
    />
  )
}
