import BrainCard from './BrainCard'

const LEVELS = [
  { name: '׳©׳˜׳—׳™', example: '׳”׳׳ ׳”׳׳™׳׳” ׳›׳×׳•׳‘׳” ׳‘׳׳•׳×׳™׳•׳× ׳’׳“׳•׳׳•׳×?', depth: 10, color: '#ef4444' },
  { name: '׳₪׳•׳ ׳•׳׳•׳’׳™', example: '׳”׳׳ ׳”׳׳™׳׳” ׳׳×׳—׳¨׳–׳× ׳¢׳ "׳׳™׳׳”"?', depth: 35, color: '#f59e0b' },
  { name: '׳¡׳׳ ׳˜׳™', example: '׳׳” ׳”׳׳©׳׳¢׳•׳× ׳©׳ ׳”׳׳™׳׳”?', depth: 70, color: '#2ec4b6' },
  { name: '׳¢׳׳•׳§', example: '׳׳™׳ ׳”׳׳™׳׳” ׳§׳©׳•׳¨׳” ׳׳—׳•׳•׳™׳” ׳׳™׳©׳™׳×?', depth: 95, color: '#10b981' },
]

export default function BrainLevelsOfProcessing() {
  return (
    <BrainCard
      title="׳¨׳׳•׳× ׳¢׳™׳‘׳•׳“"
      subtitle="׳›׳›׳ ׳©׳¢׳׳•׳§ ׳™׳•׳×׳¨ ג€” ׳–׳•׳›׳¨׳™׳ ׳™׳•׳×׳¨"
      icon="נ"
      functions={LEVELS}
      accent="primary"
    />
  )
}
