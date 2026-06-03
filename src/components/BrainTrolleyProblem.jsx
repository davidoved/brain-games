import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Switch', desc: '׳”׳¢׳‘׳¨׳× ׳׳₪׳¡׳§', choice: '׳”׳§׳¨׳‘׳× 1, ׳”׳¦׳׳× 5', icon: 'נ›₪ן¸' },
  { name: 'Footbridge', desc: '׳“׳—׳™׳₪׳” ׳׳’׳©׳¨', choice: '׳“׳—׳™׳₪׳× ׳׳“׳ ג€” ׳׳¨׳‘׳™׳× ׳׳ ׳׳¡׳›׳™׳׳™׳', icon: 'נ‰' },
  { name: 'Utilitarian', desc: '׳×׳•׳¢׳׳×׳ ׳•׳×', math: '5 > 1', icon: 'נ”¢' },
  { name: 'Deontological', desc: '׳“׳׳•׳ ׳˜׳•׳׳•׳’׳™׳”', rule: '׳׳ ׳׳”׳¨׳•׳’ ג€” ׳׳¢׳•׳׳', icon: 'נ“' },
  { name: 'Brain', desc: 'vmPFC + amygdala', finding: 'Footbridge ׳׳₪׳¢׳™׳ ׳¨׳’׳© ׳™׳•׳×׳¨', icon: 'נ§ ' },
]

export default function BrainTrolleyProblem() {
  return (
    <BrainCard
      title="׳‘׳¢׳™׳™׳× ׳”׳¨׳›׳‘׳×"
      subtitle="׳׳”׳§׳¨׳™׳‘ ׳׳—׳“ ׳›׳“׳™ ׳׳”׳¦׳™׳ ׳—׳׳™׳©׳”?"
      icon="נ›₪ן¸"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
