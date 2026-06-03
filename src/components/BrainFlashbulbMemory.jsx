import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Event', desc: '׳׳™׳¨׳•׳¢ ׳“׳¨׳׳˜׳™', examples: '11/9, ׳¨׳¦׳— ׳§׳ ׳“׳™', icon: 'נ’¥' },
  { name: 'Vivid', desc: '׳—׳™׳•׳•׳™ ׳•׳₪׳¨׳˜׳™׳', feeling: '"׳׳ ׳™ ׳–׳•׳›׳¨ ׳”׳›׳"', icon: 'נ“¸' },
  { name: 'Accuracy', desc: '׳”׳׳ ׳׳“׳•׳™׳§?', finding: '׳‘׳™׳˜׳—׳•׳ ׳’׳‘׳•׳” ג‰  ׳׳“׳•׳™׳§', icon: 'ג“' },
  { name: 'Neural', desc: '׳׳׳™׳’׳“׳׳” + ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', role: '׳¨׳’׳© ׳׳—׳–׳§ ׳§׳™׳“׳•׳“', icon: 'נ§ ' },
  { name: 'Rehearsal', desc: '׳—׳–׳¨׳” ׳•׳“׳™׳•׳', effect: '׳׳©׳׳¨ ׳׳‘׳ ׳׳¢׳•׳•׳×', icon: 'נ”„' },
]

export default function BrainFlashbulbMemory() {
  return (
    <BrainCard
      title="Flashbulb Memory"
      subtitle="׳׳™׳₪׳” ׳”׳™׳™׳× ׳›׳©...?"
      icon="נ’¥"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
