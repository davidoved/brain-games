import BrainCard from './BrainCard'

const EFFECTS = [
  { name: 'BDNF', change: '+200%', desc: '׳—׳׳‘׳•׳ ׳©׳׳“׳©׳ ׳׳× ׳”׳׳•׳—', time: '30 ׳“׳§׳•׳× ׳׳™׳¨׳•׳‘׳™', icon: 'נ±' },
  { name: '׳–׳¨׳™׳׳× ׳“׳', change: '+30%', desc: '׳™׳•׳×׳¨ ׳—׳׳¦׳ ׳•׳’׳׳•׳§׳•׳– ׳׳׳•׳—', time: '׳׳™׳™׳“׳™', icon: 'נ’¨' },
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', change: '+2%', desc: '׳’׳“׳™׳׳” ׳׳׳©׳™׳× ׳‘׳ ׳₪׳—', time: '׳—׳•׳“׳©׳™׳™׳ ׳§׳‘׳•׳¢׳™׳', icon: 'נ§ ' },
  { name: '׳“׳•׳₪׳׳™׳', change: '+40%', desc: '׳׳•׳˜׳™׳‘׳¦׳™׳” ׳•׳×׳’׳׳•׳', time: '׳׳™׳™׳“׳™', icon: 'נ' },
  { name: '׳׳—׳¥', change: '-25%', desc: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳™׳•׳¨׳“', time: '20 ׳“׳§׳•׳×', icon: 'נ˜' },
  { name: '׳×׳©׳•׳׳× ׳׳‘', change: '+15%', desc: '׳§׳©׳‘ ׳׳׳•׳§׳“ ׳׳©׳×׳₪׳¨', time: '׳©׳‘׳•׳¢׳™׳™׳ ׳§׳‘׳•׳¢׳™׳', icon: 'נ‘ן¸' },
]

export default function BrainExerciseBrainEffects() {
  return (
    <BrainCard
      title="׳”׳©׳₪׳¢׳× ׳׳™׳׳•׳ ׳¢׳ ׳”׳׳•׳—"
      subtitle="׳”׳׳•׳— ׳׳•׳”׳‘ ׳×׳ ׳•׳¢׳”"
      icon="נƒ"
      functions={EFFECTS}
      accent="warning"
    />
  )
}
