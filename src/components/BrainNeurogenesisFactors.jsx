import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳׳™׳¨׳•׳‘׳™', boost: 95, desc: '׳¨׳™׳¦׳”, ׳©׳—׳™׳™׳”, ׳¨׳›׳™׳‘׳” ג€” ׳”׳›׳™ ׳™׳¢׳™׳', color: '#10b981' },
  { name: '׳׳׳™׳“׳”', boost: 80, desc: '׳׳׳™׳“׳” ׳©׳ ׳׳™׳•׳׳ ׳•׳× ׳—׳“׳©׳”', color: '#2ec4b6' },
  { name: '׳©׳™׳ ׳”', boost: 75, desc: '7-9 ׳©׳¢׳•׳× ׳‘׳׳—׳–׳•׳¨׳™׳ ׳׳׳׳™׳', color: '#6366f1' },
  { name: '׳“׳™׳׳˜׳”', boost: 60, desc: '׳׳•׳׳’׳” 3, ׳₪׳•׳׳˜׳™׳, ׳׳ ׳˜׳™-׳׳•׳§׳¡׳™׳“׳ ׳˜׳™׳', color: '#f59e0b' },
  { name: '׳—׳‘׳¨׳”', boost: 50, desc: '׳׳™׳ ׳˜׳¨׳׳§׳¦׳™׳•׳× ׳—׳‘׳¨׳×׳™׳•׳× ׳¢׳©׳™׳¨׳•׳×', color: '#a855f7' },
  { name: '׳׳—׳¥ ׳ ׳׳•׳', boost: 45, desc: '׳׳“׳™׳˜׳¦׳™׳”, ׳˜׳‘׳¢, ׳©׳§׳˜', color: '#ef4444' },
]

export default function BrainNeurogenesisFactors() {
  return (
    <BrainCard
      title="׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”"
      subtitle="׳׳” ׳׳’׳‘׳™׳¨ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳?"
      icon="נ±"
      functions={FACTORS}
      accent="secondary"
    />
  )
}
