import BrainCard from './BrainCard'

const EFFECTS = [
  { name: '׳₪׳׳¦׳‘׳•', desc: '׳¦׳™׳₪׳™׳™׳” ׳—׳™׳•׳‘׳™׳× ג†’ ׳×׳•׳¦׳׳” ׳—׳™׳•׳‘׳™׳×', mechanism: 'endorphins, dopamine ג€” ׳׳¡׳׳•׳׳™ ׳×׳’׳׳•׳', power: '30-40% ׳”׳©׳₪׳¢׳”', icon: 'ג…' },
  { name: '׳ ׳•׳¦׳‘׳•', desc: '׳¦׳™׳₪׳™׳™׳” ׳©׳׳™׳׳™׳× ג†’ ׳×׳•׳¦׳׳” ׳©׳׳™׳׳™׳×', mechanism: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳’׳‘׳•׳” ג€” ׳׳—׳¥', power: '׳׳×׳§׳“׳ ׳׳”׳¨ ׳™׳•׳×׳¨', icon: 'ג' },
  { name: 'Context', desc: '׳¦׳‘׳¢ ׳’׳׳•׳׳”, ׳‘׳§׳‘׳•׳§, ׳¡׳‘׳™׳‘׳”', mechanism: '׳§׳•׳ ׳“׳™׳¦׳™׳•׳ ׳™׳ ׳’ ׳§׳׳׳¡׳™', power: '׳’׳ ׳‘׳׳™ ׳™׳“׳™׳¢׳”', icon: 'נ¥' },
  { name: 'Open-label', desc: '׳™׳•׳“׳¢׳™׳ ׳©׳–׳” ׳₪׳׳¦׳‘׳• ג€” ׳¢׳“׳™׳™׳ ׳¢׳•׳‘׳“!', mechanism: '׳¦׳™׳₪׳™׳™׳” ׳׳•׳“׳¢׳×', power: '50% ׳”׳©׳₪׳¢׳” ׳©׳ ׳₪׳׳¦׳‘׳•', icon: 'נ₪¯' },
]

export default function BrainPlaceboNocebo() {
  return (
    <BrainCard
      title="׳₪׳׳¦׳‘׳• ׳•׳ ׳•׳¦׳‘׳•"
      subtitle="׳”׳׳•׳— ׳¨׳™׳₪׳ ג€” ׳׳• ׳”׳₪׳ ׳—׳•׳׳”"
      icon="נ’"
      functions={EFFECTS}
      accent="accent"
    />
  )
}
