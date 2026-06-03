import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳׳׳™׳“׳” ׳—׳“׳©׳”', value: 0, target: 80, color: '#2ec4b6' },
  { name: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×', value: 0, target: 70, color: '#10b981' },
  { name: '׳©׳™׳ ׳” ׳׳™׳›׳•׳×׳™׳×', value: 0, target: 90, color: '#6366f1' },
  { name: '׳×׳–׳•׳ ׳” ׳‘׳¨׳™׳׳”', value: 0, target: 60, color: '#f59e0b' },
  { name: '׳׳“׳™׳˜׳¦׳™׳”', value: 0, target: 50, color: '#a855f7' },
  { name: '׳—׳‘׳¨׳”', value: 0, target: 65, color: '#ec4899' },
]

export default function BrainNeuroplasticityChart() {
  return (
    <BrainCard
      title="׳׳“׳“ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×"
      subtitle="׳›׳›׳ ׳©׳”׳׳“׳“ ׳’׳‘׳•׳” ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳׳•׳— ׳©׳׳ ׳’׳׳™׳© ׳™׳•׳×׳¨"
      icon="נ§¬"
      functions={FACTORS}
      accent="primary"
    />
  )
}
