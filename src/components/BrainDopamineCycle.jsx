import BrainCard from './BrainCard'

const PHASES = [
  { name: '׳¨׳¦׳•׳', desc: '׳“׳•׳₪׳׳™׳ ׳¢׳•׳׳” ג€” ׳¨׳¦׳•׳ ׳׳₪׳¢׳•׳', icon: 'ג¡' },
  { name: '׳₪׳¢׳•׳׳”', desc: '׳”׳×׳—׳ ׳׳× ׳”׳׳©׳™׳׳”', icon: 'נ¯' },
  { name: '׳”׳×׳§׳“׳׳•׳×', desc: '׳“׳•׳₪׳׳™׳ ׳׳׳©׳™׳ ׳׳¢׳׳•׳×', icon: 'נ“ˆ' },
  { name: '׳”׳©׳׳׳”', desc: '׳©׳™׳ ׳”׳“׳•׳₪׳׳™׳ ג€” ׳¡׳™׳₪׳•׳§', icon: 'נ†' },
  { name: '׳™׳¨׳™׳“׳”', desc: '׳“׳•׳₪׳׳™׳ ׳™׳•׳¨׳“ ג€” ׳¦׳•׳¨׳ ׳‘׳׳ ׳•׳—׳”', icon: 'נ˜' },
  { name: '׳׳ ׳•׳—׳”', desc: '׳׳™׳׳•׳™ ׳׳—׳“׳© ׳©׳ ׳”׳“׳•׳₪׳׳™׳', icon: 'נ”‹' },
]

export default function BrainDopamineCycle() {
  return (
    <BrainCard
      title="׳׳—׳–׳•׳¨ ׳”׳“׳•׳₪׳׳™׳"
      subtitle=""
      icon="ג¡"
      functions={PHASES}
      accent="warning"
    />
  )
}
