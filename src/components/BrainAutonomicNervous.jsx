import BrainCard from './BrainCard'

const MODES = [
  { name: '׳¡׳™׳׳₪׳˜׳˜׳™׳×', role: '" fight or flight"', effects: '׳“׳•׳₪׳§ ׳׳•׳׳¥, ׳©׳¨׳™׳¨׳™׳ ׳׳×׳•׳—׳™׳, ׳–׳™׳¢׳”', color: '#ef4444' },
  { name: '׳₪׳¨׳¡׳™׳׳₪׳˜׳˜׳™׳×', role: '"rest and digest"', effects: '׳¨׳’׳™׳¢׳”, ׳¢׳™׳›׳•׳, ׳©׳™׳§׳•׳', color: '#10b981' },
]

export default function BrainAutonomicNervous() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳”׳¢׳¦׳‘׳™׳ ׳”׳׳•׳˜׳•׳ ׳•׳׳™׳×"
      subtitle="׳׳¢׳‘׳¨ ׳‘׳™׳ ׳׳׳—׳׳” ׳׳¨׳’׳™׳¢׳”"
      icon="ג¡"
      functions={MODES}
      accent="success"
    />
  )
}
