import BrainCard from './BrainCard'

const TASKS = [
  { name: '׳×׳›׳ ׳•׳', desc: '׳—׳׳§ ׳׳©׳™׳׳” ׳׳©׳׳‘׳™׳', done: false },
  { name: '׳¢׳“׳™׳₪׳•׳™׳•׳×', desc: '׳‘׳—׳¨ ׳׳× ׳”׳׳©׳™׳׳” ׳”׳—׳©׳•׳‘׳” ׳‘׳™׳•׳×׳¨ ׳׳”׳™׳•׳', done: false },
  { name: '׳¢׳™׳›׳•׳‘', desc: '׳—׳›׳” 10 ׳“׳§׳•׳× ׳׳₪׳ ׳™ ׳©׳׳×׳” ׳₪׳•׳ ׳” ׳׳׳©׳™׳׳” ׳©׳׳™׳ ׳” ׳“׳—׳•׳₪׳”', done: false },
  { name: '׳’׳׳™׳©׳•׳×', desc: '׳©׳ ׳” ׳׳× ׳”׳×׳•׳›׳ ׳™׳× ׳׳ ׳׳©׳”׳• ׳׳ ׳¢׳•׳‘׳“', done: false },
  { name: '׳‘׳§׳¨׳”', desc: '׳‘׳“׳•׳§ ׳׳× ׳”׳”׳×׳§׳“׳׳•׳× ׳›׳ ׳©׳¢׳”', done: false },
]

export default function BrainExecutiveFunction() {
  return (
    <BrainCard
      title="׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳ ׳™׳”׳•׳׳™׳•׳×"
      subtitle=""
      icon="נ›ן¸"
      functions={TASKS}
      accent="secondary"
    />
  )
}
