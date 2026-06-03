import BrainCard from './BrainCard'

const EXAMPLES = [
  { name: '׳›׳₪׳•׳× ׳™׳“׳™׳™׳ ׳₪׳×׳•׳—׳•׳×', effect: '׳™׳•׳×׳¨ ׳₪׳×׳™׳—׳•׳× ׳׳¨׳¢׳™׳•׳ ׳•׳× ׳—׳“׳©׳™׳', mechanism: '׳׳˜׳₪׳•׳¨׳” ׳’׳•׳₪׳ ׳™׳× ג†’ ׳׳•׳—' },
  { name: '׳™׳©׳™׳‘׳” ׳–׳§׳•׳₪׳”', effect: '׳™׳•׳×׳¨ ׳‘׳™׳˜׳—׳•׳ ׳¢׳¦׳׳™', mechanism: '׳׳¦׳‘ ׳’׳•׳£ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳•׳¨׳׳•׳ ׳™׳' },
  { name: '׳—׳™׳•׳ ׳›׳₪׳•׳™', effect: '׳©׳™׳₪׳•׳¨ ׳׳¦׳‘ ׳¨׳•׳—', mechanism: '׳׳©׳•׳‘ ׳׳©׳¨׳™׳¨׳™ ׳׳₪׳ ׳™׳' },
  { name: '׳׳’׳¢ ׳—׳', effect: '׳™׳•׳×׳¨ ׳׳׳•׳ ׳‘׳׳—׳¨׳™׳', mechanism: '׳—׳•׳ ג†’ ׳§׳©׳¨ ׳¨׳’׳©׳™' },
]

export default function BrainEmbodiedCognition() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳‘׳©׳×"
      subtitle="׳”׳’׳•׳£ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳—׳©׳™׳‘׳”"
      icon="נ₪¸"
      functions={EXAMPLES}
      accent="secondary"
    />
  )
}
