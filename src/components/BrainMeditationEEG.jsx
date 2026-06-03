import BrainCard from './BrainCard'

const WAVES = [
  { name: '׳‘׳˜׳', freq: '13-30 Hz', state: '׳¢׳¨׳ ׳•׳×, ׳—׳©׳™׳‘׳”', color: '#f59e0b' },
  { name: '׳׳׳₪׳', freq: '8-12 Hz', state: '׳¨׳’׳™׳¢׳”, ׳™׳¦׳™׳¨׳×׳™׳•׳×', color: '#10b981' },
  { name: '׳×׳˜׳', freq: '4-7 Hz', state: '׳׳“׳™׳˜׳¦׳™׳”, ׳©׳™׳ ׳” ׳§׳׳”', color: '#a855f7' },
  { name: '׳“׳׳×׳', freq: '0.5-3 Hz', state: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', color: '#6366f1' },
]

export default function BrainMeditationEEG() {
  return (
    <BrainCard
      title="׳׳“׳™׳˜׳¦׳™׳” ׳¢׳ ׳’׳׳™ ׳׳•׳—"
      subtitle=""
      icon="נ§˜"
      functions={WAVES}
      accent="warning"
    />
  )
}
