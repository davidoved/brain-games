import BrainCard from './BrainCard'

const PROTOCOLS = [
  { name: 'SMR (12-15 Hz)', desc: 'sensorimotor rhythm ג€” ׳¨׳’׳™׳¢׳”', condition: 'ADHD, insomnia', evidence: '׳׳‘׳•׳¡׳¡ ׳”׳™׳˜׳‘', icon: 'נ˜' },
  { name: 'Alpha (8-12 Hz)', desc: '׳¨׳’׳™׳¢׳” ׳׳•׳“׳¢׳× ג€” ׳׳“׳™׳˜׳¦׳™׳”', condition: '׳—׳¨׳“׳”, ׳׳—׳¥', evidence: '׳‘׳™׳ ׳•׳ ׳™', icon: 'נ§˜' },
  { name: 'Beta (15-20 Hz)', desc: '׳¢׳¨׳ ׳•׳× ג€” ׳§׳©׳‘ ׳׳׳•׳§׳“', condition: 'ADHD ג€” ׳§׳©׳‘', evidence: '׳׳‘׳•׳¡׳¡', icon: 'נ‘ן¸' },
  { name: 'Theta/Beta ratio', desc: ' ׳™׳—׳¡ ׳ ׳׳•׳ = ׳§׳©׳‘ ׳˜׳•׳‘', condition: 'ADHD ג€” ׳“׳™׳׳’׳ ׳•׳¡׳˜׳™׳§׳”', evidence: 'FDA approved', icon: 'נ“' },
  { name: 'Slow Cortical', desc: 'SCP ג€” ׳©׳׳™׳˜׳” ׳׳•׳“׳¢׳×', condition: 'epilepsy, ADHD', evidence: '׳—׳–׳§', icon: 'ג¡' },
]

export default function BrainNeurofeedback() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳׳©׳•׳‘"
      subtitle="׳׳׳׳“ ׳׳× ׳”׳׳•׳— ׳׳©׳׳•׳˜ ׳‘׳¢׳¦׳׳•"
      icon="נ“¡"
      functions={PROTOCOLS}
      accent="success"
    />
  )
}
