import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Go', desc: '׳×׳’׳•׳‘׳” ׳׳”׳™׳¨׳”', trigger: 'X ׳׳• O ג€” ׳׳—׳¥', icon: 'ג…' },
  { name: 'No-Go', desc: '׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳”', trigger: '׳¦׳‘׳¢ ׳׳“׳•׳ ג€” ׳׳ ׳×׳׳—׳¥', icon: 'נ›‘' },
  { name: 'Inhibition', desc: '׳¢׳™׳›׳•׳‘ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', mechanism: 'rIFG, pre-SMA', icon: 'ג¡' },
  { name: 'Impulsivity', desc: '׳˜׳¢׳•׳× ׳‘-No-Go', measure: ' commission errors', icon: 'נ”¥' },
  { name: 'ADHD', desc: '׳§׳•׳©׳™ ׳‘-No-Go', finding: '׳™׳•׳×׳¨ ׳©׳’׳™׳׳•׳×', icon: 'ג ן¸' },
]

export default function BrainGoNoGo() {
  return (
    <BrainCard
      title="Go/No-Go"
      subtitle="׳׳—׳¥ ג€” ׳׳‘׳ ׳׳ ׳×׳׳™׳“"
      icon="נ®"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
