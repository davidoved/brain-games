import BrainCard from './BrainCard'

const STAGES = [
  { name: 'N1', desc: '׳©׳™׳ ׳” ׳§׳׳” ג€” ׳׳¢׳‘׳¨ ׳׳¢׳¨׳ ׳•׳×', duration: '5-10 ׳“׳§׳•׳×', color: '#f59e0b' },
  { name: 'N2', desc: '׳©׳™׳ ׳” ׳§׳׳”-׳‘׳™׳ ׳•׳ ׳™׳× ג€” ׳“׳—׳™׳§׳•׳× ׳¢׳™׳', duration: '10-25 ׳“׳§׳•׳×', color: '#2ec4b6' },
  { name: 'N3', desc: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳” ג€” ׳”׳—׳׳׳” ׳₪׳™׳–׳™׳×', duration: '20-40 ׳“׳§׳•׳×', color: '#6366f1' },
  { name: 'REM', desc: '׳—׳׳•׳׳•׳× ג€” ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳¨׳’׳©׳™׳×', duration: '10-60 ׳“׳§׳•׳×', color: '#a855f7' },
]

export default function BrainSleepStages() {
  return (
    <BrainCard
      title="׳©׳׳‘׳™ ׳©׳™׳ ׳”"
      subtitle="׳׳—׳–׳•׳¨ ׳”׳©׳™׳ ׳” ג€” N1 ג†’ N2 ג†’ N3 ג†’ REM"
      icon="נ˜´"
      functions={STAGES}
      accent="accent"
    />
  )
}
