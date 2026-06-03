import BrainCard from './BrainCard'

const TASKS = [
  { name: '׳׳›׳×׳•׳‘ ׳׳™׳™׳ ׳—׳©׳•׳‘', done: false },
  { name: '׳׳¡׳™׳™׳ ׳₪׳¨׳•׳™׳§׳˜', done: false },
  { name: '׳׳“׳‘׳¨ ׳¢׳ ׳”׳‘׳•׳¡', done: false },
  { name: '׳׳¡׳’׳•׳¨ ׳—׳©׳‘׳•׳ ׳‘׳ ׳§', done: false },
]

export default function BrainZeigarnikEffect() {
  return (
    <BrainCard
      title="׳׳₪׳§׳˜ ׳–׳™׳™׳’׳¨׳ ׳™׳§"
      subtitle="׳׳©׳™׳׳•׳× ׳₪׳×׳•׳—׳•׳× ׳×׳•׳₪׳¡׳•׳× ׳–׳™׳›׳¨׳•׳"
      icon="נ“"
      functions={TASKS}
      accent="success"
    />
  )
}
