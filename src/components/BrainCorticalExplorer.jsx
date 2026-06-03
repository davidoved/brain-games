import BrainCard from './BrainCard'

const AREAS = [
  { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', func: '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×, ׳×׳›׳ ׳•׳, ׳¢׳™׳›׳•׳‘', color: '#2ec4b6', size: 30 },
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', func: '׳–׳™׳›׳¨׳•׳, ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™', color: '#a855f7', size: 20 },
  { name: '׳׳׳™׳’׳“׳׳”', func: '׳¨׳’׳©׳•׳×, ׳₪׳—׳“, ׳×׳’׳׳•׳', color: '#ec4899', size: 15 },
  { name: '׳×׳׳׳•׳¡', func: '׳׳׳¡׳¨ ׳—׳•׳©׳™', color: '#f59e0b', size: 18 },
  { name: '׳׳•׳— ׳§׳˜׳', func: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', color: '#10b981', size: 22 },
  { name: '׳׳¦׳§׳•׳׳”', func: '׳¢׳™׳‘׳•׳“ ׳׳•׳“׳™׳˜׳•׳¨׳™', color: '#6366f1', size: 16 },
  { name: '׳’׳©׳¨', func: '׳×׳§׳©׳•׳¨׳× ׳‘׳™׳ ׳—׳¦׳׳™ ׳”׳׳•׳—', color: '#ef4444', size: 12 },
]

export default function BrainCorticalExplorer() {
  return (
    <BrainCard
      title="׳׳₪׳× ׳§׳•׳¨׳˜׳§׳¡"
      subtitle=""
      icon="נ§ "
      functions={AREAS}
      accent="accent"
    />
  )
}
