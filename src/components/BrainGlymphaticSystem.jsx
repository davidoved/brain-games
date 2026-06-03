import BrainCard from './BrainCard'

const PHASES = [
  { name: '׳¢׳¨׳ ׳•׳×', state: '׳׳¢׳¨׳›׳× ׳”׳’׳׳™׳׳₪׳˜׳™׳× ׳›׳‘׳•׳™׳”', why: '׳ ׳₪׳— ׳×׳׳™׳ ׳’׳“׳•׳ ג€” ׳׳ ׳׳•׳×׳™׳¨ ׳׳§׳•׳ ׳׳ ׳•׳–׳', icon: 'נ' },
  { name: '׳©׳™׳ ׳” N3', state: '׳׳¢׳¨׳›׳× ׳₪׳¢׳™׳׳” ׳‘-60%', why: '׳ ׳₪׳— ׳×׳׳™׳ ׳§׳˜׳ ג€” ׳׳¨׳—׳‘ ׳׳ ׳™׳§׳•׳™', icon: 'נ™' },
  { name: '׳©׳™׳ ׳” REM', state: '׳׳¢׳¨׳›׳× ׳₪׳¢׳™׳׳” ׳‘-90%', why: '׳ ׳™׳§׳•׳™ ׳׳§׳¡׳™׳׳׳™ ׳©׳ ׳¨׳¢׳׳™׳', icon: 'ג¨' },
]

export default function BrainGlymphaticSystem() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳”׳’׳׳™׳׳₪׳˜׳™׳×"
      subtitle="׳׳ ׳§׳” ׳¨׳¢׳׳™׳ ׳׳”׳׳•׳— ׳‘׳׳™׳׳”"
      icon="נ§¹"
      functions={PHASES}
      accent="accent"
    />
  )
}
