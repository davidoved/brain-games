import BrainCard from './BrainCard'

const EFFECTS = [
  { name: '24 ׳©׳¢׳•׳×', desc: ' blood alcohol 0.1%', impact: '׳§׳©׳‘ ׳™׳¨׳•׳“, reaction time', icon: 'נ˜´' },
  { name: '48 ׳©׳¢׳•׳×', desc: 'microsleeps ג€” ׳ ׳׳ ׳•׳ ׳§׳¦׳¨', impact: '׳׳™׳§׳¨׳•-׳©׳™׳ ׳” ׳©׳ 30 ׳©׳ ׳™׳•׳×', icon: 'נ’₪' },
  { name: '72 ׳©׳¢׳•׳×', desc: 'hallucinations ג€” ׳”׳–׳™׳•׳×', impact: '׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳” ג€” ׳׳ ׳׳׳™׳×׳™', icon: 'נ‘»' },
  { name: 'Amyloid', desc: '׳ ׳™׳§׳•׳™ ׳׳§׳•׳™ ג€” glymphatic', impact: '׳¡׳™׳›׳•׳ Alzheimer ג†‘', icon: 'נ§ ' },
  { name: 'Recovery', desc: '׳׳׳” ׳׳™׳©׳•׳ ׳׳¡׳₪׳™׳§ ׳׳ ׳׳¡׳₪׳™׳§?', impact: '׳—׳•׳‘ ׳©׳™׳ ׳” ג€” ׳׳ ׳׳©׳×׳׳', icon: 'ג ן¸' },
]

export default function BrainSleepDeprivation() {
  return (
    <BrainCard
      title="׳—׳•׳¡׳¨ ׳©׳™׳ ׳”"
      subtitle="׳׳” ׳§׳•׳¨׳” ׳׳׳•׳— ׳‘׳׳™ ׳©׳™׳ ׳”?"
      icon="נ™"
      functions={EFFECTS}
      accent="success"
    />
  )
}
