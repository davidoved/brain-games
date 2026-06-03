import BrainCard from './BrainCard'

const BOOSTERS = [
  { name: '׳¨׳™׳¦׳”', neuro: 15, icon: 'נƒ' },
  { name: '׳׳׳™׳“׳”', neuro: 12, icon: 'נ“' },
  { name: '׳©׳™׳ ׳”', neuro: 20, icon: 'נ˜´' },
  { name: '׳׳“׳™׳˜׳¦׳™׳”', neuro: 10, icon: 'נ§˜' },
  { name: '׳×׳–׳•׳ ׳”', neuro: 8, icon: 'נ¥—' },
  { name: '׳—׳‘׳¨׳”', neuro: 7, icon: 'נ‘¥' },
]

export default function BrainNeuroGenesisTracker() {
  return (
    <BrainCard
      title="׳׳¢׳§׳‘ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”"
      subtitle=""
      icon="נ±"
      functions={BOOSTERS}
      accent="accent"
    />
  )
}
