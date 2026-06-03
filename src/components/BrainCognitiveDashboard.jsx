import BrainCard from './BrainCard'

const DOMAINS = [
  { name: '׳–׳™׳›׳¨׳•׳', icon: 'נ§ ', score: 72, color: '#6366f1' },
  { name: '׳§׳©׳‘', icon: 'נ¯', score: 65, color: '#f59e0b' },
  { name: '׳׳”׳™׳¨׳•׳×', icon: 'ג¡', score: 58, color: '#06b6d4' },
  { name: '׳’׳׳™׳©׳•׳×', icon: 'נ”„', score: 81, color: '#ec4899' },
  { name: '׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×', icon: 'נ§©', score: 74, color: '#10b981' },
  { name: '׳©׳₪׳”', icon: 'נ—£ן¸', score: 69, color: '#8b5cf6' },
]

export default function BrainCognitiveDashboard() {
  return (
    <BrainCard
      title=""
      subtitle="׳”׳׳“׳“׳™׳ ׳׳‘׳•׳¡׳¡׳™׳ ׳¢׳ ׳‘׳™׳¦׳•׳¢׳™ ׳”׳׳©׳—׳§׳™׳ ׳”׳׳—׳¨׳•׳ ׳™׳ ׳©׳׳"
      icon="נ§ "
      functions={DOMAINS}
      accent="accent"
    />
  )
}
