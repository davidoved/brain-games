import BrainCard from './BrainCard'

const EXERCISES = [
  { name: '׳›׳₪׳•׳× ׳¨׳’׳׳™׳™׳', brain: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳׳•׳—׳™׳×', desc: '30 ׳©׳ ׳™׳•׳×', done: false },
  { name: '׳¢׳׳™׳“׳” ׳¢׳ ׳¨׳’׳ ׳׳—׳×', brain: '׳׳¢׳¨׳›׳× ׳©׳™׳•׳•׳™ ׳”׳׳©׳§׳', desc: '20 ׳©׳ ׳™׳•׳× ׳׳›׳ ׳¨׳’׳', done: false },
  { name: '׳¡׳™׳‘׳•׳‘׳™ ׳׳¨׳₪׳§׳™׳', brain: '׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™', desc: '10 ׳׳›׳ ׳¦׳“', done: false },
  { name: '׳ ׳©׳™׳׳•׳× ׳¢׳׳•׳§׳•׳×', brain: '׳¢׳¦׳‘ ׳”׳ ׳©׳™׳׳” (Vagus)', desc: '5 ׳ ׳©׳™׳׳•׳× ׳‘׳˜׳', done: false },
  { name: '׳׳’׳¢ ׳׳¦׳‘׳¢׳•׳×', brain: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳¡׳ ׳¡׳•׳¨׳™', desc: '׳׳’׳•׳“׳ ׳׳›׳ ׳׳¦׳‘׳¢', done: false },
  { name: '׳”׳׳™׳›׳” ׳׳׳—׳•׳¨', brain: '׳×׳₪׳§׳•׳“׳™׳ ׳ ׳™׳”׳•׳׳™׳™׳', desc: '5 ׳¦׳¢׳“׳™׳', done: false },
]

export default function BrainNeuroFitness() {
  return (
    <BrainCard
      title="׳›׳•׳©׳¨ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™"
      subtitle="׳×׳¨׳’׳™׳׳™׳ ׳©׳׳—׳‘׳¨׳™׳ ׳’׳•׳£ ׳•׳׳•׳—"
      icon="נƒ"
      functions={EXERCISES}
      accent="teal"
    />
  )
}
