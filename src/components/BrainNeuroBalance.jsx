import BrainCard from './BrainCard'

const EXERCISES = [
  { name: '׳¢׳׳™׳“׳” ׳¢׳ ׳¨׳’׳ ׳׳—׳×', duration: 30, brain: '׳׳•׳— ׳§׳˜׳ + ׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳˜׳׳™' },
  { name: '׳”׳׳™׳›׳” ׳¢׳ ׳§׳• ׳“׳׳™׳•׳ ׳™', duration: 30, brain: '׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”' },
  { name: '׳¡׳™׳‘׳•׳‘ ׳¨׳׳© + ׳”׳׳™׳›׳”', duration: 20, brain: '׳׳¢׳¨׳›׳× ׳©׳™׳•׳•׳™ ׳”׳׳©׳§׳' },
  { name: '׳§׳₪׳™׳¦׳•׳× ׳‘׳׳§׳•׳', duration: 20, brain: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳׳•׳˜׳•׳¨׳™׳×' },
  { name: '׳¢׳׳™׳“׳” ׳‘׳¢׳™׳ ׳™׳™׳ ׳¢׳¦׳•׳׳•׳×', duration: 20, brain: '׳×׳₪׳§׳•׳“׳™׳ ׳ ׳™׳”׳•׳׳™׳™׳' },
]

export default function BrainNeuroBalance() {
  return (
    <BrainCard
      title="׳׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™"
      subtitle=""
      icon="ג–ן¸"
      functions={EXERCISES}
      accent="teal"
    />
  )
}
