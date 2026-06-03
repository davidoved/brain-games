import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳—׳©׳™׳₪׳”', brain: 'dopamine spike', desc: '׳”׳ ׳׳” ׳¨׳׳©׳•׳ ׳™׳× ג€” "wow"', icon: 'ג¨' },
  { name: '׳׳׳™׳“׳”', brain: 'nucleus accumbens + hippocampus', desc: '׳§׳™׳©׳•׳¨ ׳‘׳™׳ ׳₪׳¢׳•׳׳” ׳׳×׳’׳׳•׳', icon: 'נ“' },
  { name: '׳”׳×׳׳›׳¨׳•׳×', brain: 'dopamine receptors ׳׳×׳׳¢׳˜׳™׳', desc: '׳¦׳¨׳™׳ ׳™׳•׳×׳¨ ׳׳׳•׳×׳• ׳׳₪׳§׳˜', icon: 'נ“ˆ' },
  { name: '׳ ׳¡׳™׳’׳”', brain: 'prefrontal cortex + amygdala', desc: '׳—׳¨׳“׳”, ׳“׳™׳›׳׳•׳, ׳›׳׳‘', icon: 'ג¬‡ן¸' },
  { name: '׳”׳×׳׳›׳¨׳•׳× ׳›׳¨׳•׳ ׳™׳×', brain: 'basal ganglia habits', desc: '׳׳•׳˜׳•׳׳˜׳™ ג€” ׳׳ ׳‘׳©׳׳™׳˜׳”', icon: 'נ”’' },
]

export default function BrainAddictionMechanism() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳”׳×׳׳›׳¨׳•׳×"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳ ׳×׳₪׳¡ ׳‘׳”׳×׳׳›׳¨׳•׳×"
      icon="נ”—"
      functions={STAGES}
      accent="teal"
    />
  )
}
