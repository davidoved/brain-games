import BrainCard from './BrainCard'

const TOPICS = [
  { name: '׳—׳©׳‘׳•׳', color: '#2ec4b6' },
  { name: '׳’׳™׳׳•׳׳˜׳¨׳™׳”', color: '#a855f7' },
  { name: '׳׳׳’׳‘׳¨׳”', color: '#f59e0b' },
]

export default function BrainInterleaving() {
  return (
    <BrainCard
      title="׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳×"
      subtitle="׳¢׳¨׳‘׳‘ ׳ ׳•׳©׳׳™׳ ׳׳—׳™׳–׳•׳§ ׳”׳–׳™׳›׳¨׳•׳"
      icon="נ”„"
      functions={TOPICS}
      accent="primary"
    />
  )
}
