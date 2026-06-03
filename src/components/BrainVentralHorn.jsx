import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” output', role: 'contains lower motor neurons', icon: 'נ‹ן¸' },
  { name: 'LMN', desc: 'LMN ג€” lower', role: 'lower motor neurons exit via ventral roots', icon: 'נ”½' },
  { name: 'Somatic', desc: '׳¡׳•׳׳˜׳™ ג€” voluntary', role: 'voluntary muscle control', icon: 'נ’×' },
  { name: 'Autonomic', desc: '׳׳•׳˜׳•׳ ׳•׳׳™ ג€” sympathetic', role: 'preganglionic sympathetic neurons', icon: 'ג₪ן¸' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” flaccid', role: 'lesion ג†’ flaccid paralysis & atrophy', icon: 'ג ן¸' },
]

export default function BrainVentralHorn() {
  return (
    <BrainCard
      title="׳”׳§׳¨׳ ׳”׳’׳—׳•׳ ׳™׳×"
      subtitle="Ventral Horn ג€” ׳”׳׳ ׳•׳¢׳™׳ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”."
      icon="נ”½"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
