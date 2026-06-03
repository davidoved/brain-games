import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: 'coordination, timing, precision', role: 'smooth movement', icon: 'נƒ' },
  { name: 'Cognitive', desc: 'language, attention, planning', role: 'mental prediction', icon: 'נ§ ' },
  { name: 'Emotional', desc: 'affective cerebellum', role: 'regulation, empathy', icon: 'ג₪ן¸' },
  { name: 'Vestibular', desc: 'balance, posture', role: 'spatial orientation', icon: 'נ§­' },
  { name: 'Timing', desc: 'internal clock ג€” milliseconds', role: 'rhythm, prediction', icon: 'ג±ן¸' },
]

export default function BrainCerebellumFunctions() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳§׳˜׳ ג€” ׳×׳₪׳§׳™׳“׳™׳"
      subtitle="׳™׳•׳×׳¨ ׳׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ג€” ׳—׳™׳©׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©"
      icon="נ§ "
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
