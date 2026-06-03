import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Threat Simulation', desc: '׳”׳׳•׳— ׳׳×׳׳׳ ׳׳׳™׳•׳׳™׳ ג€” ׳‘׳‘׳˜׳—׳”', evidence: '70% ׳׳”׳—׳׳•׳׳•׳× ׳©׳׳™׳׳™׳™׳', icon: 'נ¦' },
  { name: 'Memory Consolidation', desc: '׳׳™׳•׳ ׳•׳©׳™׳׳•׳‘ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳“׳©׳™׳', evidence: '׳©׳™׳ ׳” REM ׳—׳©׳•׳‘׳” ׳׳׳׳™׳“׳”', icon: 'נ“' },
  { name: 'Emotional Regulation', desc: '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳•׳× ׳׳‘׳׳™ ׳׳”׳×׳¢׳•׳¨׳¨', evidence: '׳“׳™׳›׳׳•׳ = REM ׳™׳×׳¨', icon: 'נ˜' },
  { name: 'Creativity', desc: '׳—׳™׳‘׳•׳¨׳™׳ ׳׳¨׳•׳—׳§׳™׳ ג€” ׳¨׳¢׳™׳•׳ ׳•׳× ׳—׳“׳©׳™׳', evidence: '׳׳₪׳™׳׳• Einstein ׳—׳׳', icon: 'נ’¡' },
  { name: 'Brain Maintenance', desc: '׳ ׳™׳§׳•׳™ ׳¨׳¢׳׳™׳ ׳•׳×׳™׳§׳•׳', evidence: '׳’׳׳™׳׳₪׳˜׳™׳× ׳₪׳¢׳™׳׳” ׳‘-REM', icon: 'נ§¹' },
]

export default function BrainDreamFunctions() {
  return (
    <BrainCard
      title="׳×׳₪׳§׳™׳“׳™ ׳”׳—׳׳•׳"
      subtitle="׳׳׳” ׳”׳׳•׳— ׳—׳•׳׳?"
      icon="נ™"
      functions={THEORIES}
      accent="primary"
    />
  )
}
