import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Go', desc: '׳×׳’׳•׳‘׳” ׳׳”׳™׳¨׳”', example: '׳׳—׳¥ ׳¢׳ X', icon: 'ג…' },
  { name: 'Stop', desc: '׳¡׳™׳׳ ׳¢׳¦׳•׳¨', signal: '׳¦׳₪׳¦׳•׳£ ג€” ׳¢׳¦׳•׳¨', icon: 'נ›‘' },
  { name: 'SSRT', desc: '׳–׳׳ ׳¢׳¦׳™׳¨׳”', measure: '׳—׳™׳©׳•׳‘ ׳׳׳•׳¦׳¢', icon: 'ג±ן¸' },
  { name: 'Race', desc: '׳׳•׳“׳ ׳”׳׳¨׳•׳¥', model: 'Go vs. Stop', icon: 'נ' },
  { name: 'ADHD', desc: 'SSRT ׳׳™׳˜׳™', finding: '׳§׳•׳©׳™ ׳‘׳¢׳¦׳™׳¨׳”', icon: 'ג ן¸' },
]

export default function BrainStopSignal() {
  return (
    <BrainCard
      title="Stop Signal"
      subtitle="׳׳¢׳¦׳•׳¨ ׳‘׳׳׳¦׳¢"
      icon="נ›‘"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
