import BrainCard from './BrainCard'

const ACTIVITIES = [
  { name: '׳×׳¨׳’׳•׳ ׳׳™׳•׳׳ ׳•׳×', myelin: 5, icon: 'נ¯' },
  { name: '׳׳׳™׳“׳” ׳—׳•׳–׳¨׳×', myelin: 4, icon: 'נ“' },
  { name: '׳׳•׳׳’׳” 3', myelin: 3, icon: 'נ' },
  { name: '׳©׳™׳ ׳” ׳׳¡׳₪׳§׳×', myelin: 3, icon: 'נ˜´' },
  { name: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×', myelin: 2, icon: 'נƒ' },
  { name: '׳×׳–׳•׳ ׳” ׳“׳׳× ׳¡׳•׳›׳¨', myelin: 2, icon: 'נ¥¦' },
]

export default function BrainMyelinationTracker() {
  return (
    <BrainCard
      title="׳׳¢׳§׳‘ ׳׳™׳׳׳™׳ ׳¦׳™׳”"
      subtitle=""
      icon="נ§¬"
      functions={ACTIVITIES}
      accent="secondary"
    />
  )
}
