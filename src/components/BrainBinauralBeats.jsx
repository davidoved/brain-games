import BrainCard from './BrainCard'

const PRESETS = [
  { name: '׳“׳׳×׳', freq: 2.5, desc: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', color: '#6366f1' },
  { name: '׳×׳˜׳', freq: 6, desc: '׳׳“׳™׳˜׳¦׳™׳”', color: '#a855f7' },
  { name: '׳׳׳₪׳', freq: 10, desc: '׳¨׳’׳™׳¢׳”', color: '#10b981' },
  { name: '׳‘׳˜׳', freq: 20, desc: '׳¨׳™׳›׳•׳–', color: '#f59e0b' },
]

export default function BrainBinauralBeats() {
  return (
    <BrainCard
      title="׳¦׳׳™׳׳™׳ ׳‘׳™׳ ׳׳•׳¨׳׳™׳™׳"
      subtitle="׳×׳“׳¨׳™׳ ׳©׳׳¡׳ ׳›׳¨׳ ׳™׳ ׳’׳׳™ ׳׳•׳—"
      icon="נ§"
      functions={PRESETS}
      accent="success"
    />
  )
}
