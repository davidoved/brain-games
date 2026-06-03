import BrainCard from './BrainCard'

const OSCILLATIONS = [
  { name: '׳’׳׳', hz: '30-100', role: '׳×׳•׳‘׳ ׳”, ׳—׳©׳™׳‘׳” ׳׳•׳¨׳›׳‘׳×', where: '׳”׳›׳', color: '#a855f7' },
  { name: '׳‘׳˜׳', hz: '13-30', role: '׳¢׳¨׳ ׳•׳×, ׳¨׳™׳›׳•׳– ׳₪׳¢׳™׳', where: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', color: '#2ec4b6' },
  { name: '׳׳׳₪׳', hz: '8-13', role: '׳¨׳’׳™׳¢׳”, ׳׳ ׳•׳—׳” ׳¢׳¨׳”', where: '׳§׳׳™׳₪׳” ׳׳—׳•׳¨׳™׳×', color: '#10b981' },
  { name: '׳×׳˜׳', hz: '4-8', role: '׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳–׳™׳›׳¨׳•׳', where: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', color: '#f59e0b' },
  { name: '׳“׳׳×׳', hz: '0.5-4', role: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”, ׳”׳—׳׳׳”', where: '׳”׳›׳', color: '#6366f1' },
]

export default function BrainNeuralOscillations() {
  return (
    <BrainCard
      title="׳×׳ ׳•׳“׳•׳× ׳¢׳¦׳‘׳™׳•׳×"
      subtitle="׳§׳¦׳‘׳™ ׳”׳׳•׳— ׳”׳׳¨׳›׳–׳™׳™׳"
      icon="ד€°ן¸"
      functions={OSCILLATIONS}
      accent="secondary"
    />
  )
}
