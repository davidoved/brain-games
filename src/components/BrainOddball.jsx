import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Standard', desc: '׳’׳™׳¨׳•׳™ ׳×׳“׳™׳¨', freq: '80%', icon: 'ג¬' },
  { name: 'Deviant', desc: '׳’׳™׳¨׳•׳™ ׳ ׳“׳™׳¨', freq: '20%', icon: 'נ”¶' },
  { name: 'P300', desc: 'ERP ׳׳ ׳“׳™׳¨', latency: '300ms', icon: 'ג¡' },
  { name: 'MMN', desc: 'Mismatch Negativity', pre: '׳׳₪׳ ׳™ ׳׳•׳“׳¢׳•׳×', icon: 'נ‘‚' },
  { name: 'Attention', desc: '׳§׳©׳‘ ׳׳©׳ ׳” P300', effect: 'P3b ׳’׳“׳•׳ ׳™׳•׳×׳¨', icon: 'נ‘ן¸' },
]

export default function BrainOddball() {
  return (
    <BrainCard
      title="Oddball Paradigm"
      subtitle="׳”׳׳•׳— ׳׳•׳”׳‘ ׳”׳₪׳×׳¢׳•׳×"
      icon="נ”¶"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
