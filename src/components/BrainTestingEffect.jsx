import BrainCard from './BrainCard'

const METHODS = [
  { name: '׳§׳¨׳™׳׳” ׳—׳•׳–׳¨׳×', retention: 30, color: '#ef4444' },
  { name: '׳”׳“׳’׳©׳•׳×', retention: 35, color: '#f59e0b' },
  { name: '׳׳₪׳× ׳׳•׳©׳’׳™׳', retention: 50, color: '#2ec4b6' },
  { name: '׳‘׳—׳ ׳׳× ׳¢׳¦׳׳', retention: 80, color: '#10b981' },
]

export default function BrainTestingEffect() {
  return (
    <BrainCard
      title="׳׳₪׳§׳˜ ׳”׳‘׳—׳™׳ ׳”"
      subtitle="׳׳׳™׳“׳” ׳”׳˜׳•׳‘׳” ׳‘׳™׳•׳×׳¨ ׳”׳™׳ ׳‘׳“׳™׳§׳”"
      icon="נ“"
      functions={METHODS}
      accent="teal"
    />
  )
}
