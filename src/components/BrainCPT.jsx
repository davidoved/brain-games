import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Target', desc: '׳׳˜׳¨׳” ׳ ׳“׳™׳¨׳”', freq: '10-20%', icon: 'נ¯' },
  { name: 'Vigilance', desc: '׳¢׳¨׳ ׳•׳× ׳׳׳•׳¨׳ ׳–׳׳', decline: '30+ min ג€” ׳™׳¨׳™׳“׳”', icon: 'נ‘ן¸' },
  { name: 'Omission', desc: '׳₪׳¡׳₪׳•׳¡ ׳׳˜׳¨׳”', meaning: '׳§׳©׳‘ ׳׳§׳•׳™', icon: 'ג' },
  { name: 'Commission', desc: '׳×׳’׳•׳‘׳” ׳׳׳ ׳׳˜׳¨׳”', meaning: 'impulsivity', icon: 'נ”¥' },
  { name: 'ADHD', desc: '׳™׳•׳×׳¨ ׳©׳’׳™׳׳•׳× ׳׳©׳ ׳™ ׳”׳¡׳•׳’׳™׳', finding: '׳§׳©׳‘ + impulse', icon: 'ג ן¸' },
]

export default function BrainCPT() {
  return (
    <BrainCard
      title="CPT"
      subtitle="׳‘׳™׳¦׳•׳¢׳™׳ ׳¨׳¦׳™׳₪׳™׳ ג€” ׳׳ ׳×׳₪׳¡׳₪׳¡"
      icon="נ¯"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
