import BrainCard from './BrainCard'

const STAGES = [
  { name: 'NREM 1', duration: '5%', desc: '׳׳¢׳‘׳¨ ג€” ׳¢׳¨׳ ׳•׳× ׳׳©׳™׳ ׳”', waves: 'theta ג€” 4-7 Hz', icon: 'נ…' },
  { name: 'NREM 2', duration: '45%', desc: '׳©׳™׳ ׳” ׳§׳׳” ג€” spindles + K-complexes', waves: 'theta + sleep spindles', icon: 'נ™' },
  { name: 'NREM 3', duration: '25%', desc: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳” ג€” Delta', waves: 'delta ג€” 0.5-4 Hz', icon: 'ג­' },
  { name: 'REM', duration: '25%', desc: '׳—׳׳•׳׳•׳× ג€” ׳׳•׳— ׳₪׳¢׳™׳, ׳©׳¨׳™׳¨׳™׳ ׳׳•׳©׳×׳§׳™׳', waves: 'beta ג€” ׳›׳׳• ׳¢׳¨', icon: 'נ’­' },
]

export default function BrainSleepArchitecture() {
  return (
    <BrainCard
      title="׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”"
      subtitle="׳׳—׳–׳•׳¨ 90 ׳“׳§׳•׳× ג€” 4-6 ׳₪׳¢׳׳™׳ ׳‘׳׳™׳׳”"
      icon="נ˜´"
      functions={STAGES}
      accent="primary"
    />
  )
}
