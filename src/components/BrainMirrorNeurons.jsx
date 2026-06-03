import BrainCard from './BrainCard'

const ACTIONS = [
  { name: '׳—׳™׳•׳', emoji: 'נ˜', mirror: '׳×׳—׳•׳©׳× ׳©׳׳—׳”' },
  { name: '׳¢׳¦׳‘', emoji: 'נ˜¢', mirror: '׳×׳—׳•׳©׳× ׳¢׳¦׳‘' },
  { name: '׳₪׳—׳“', emoji: 'נ˜¨', mirror: '׳×׳—׳•׳©׳× ׳׳×׳—' },
  { name: '׳”׳₪׳×׳¢׳”', emoji: 'נ˜²', mirror: '׳×׳—׳•׳©׳× ׳”׳₪׳×׳¢׳”' },
  { name: '׳–׳¢׳', emoji: 'נ˜ ', mirror: '׳×׳—׳•׳©׳× ׳׳—׳¥' },
  { name: '׳’׳•׳¢׳¨', emoji: 'נ¥±', mirror: '׳×׳—׳•׳©׳× ׳¢׳™׳™׳₪׳•׳×' },
]

export default function BrainMirrorNeurons() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳ ׳™ ׳׳¨׳׳”"
      subtitle="׳”׳׳•׳— ׳׳—׳§׳” ׳׳× ׳”׳¨׳’׳©׳•׳× ׳©׳ ׳׳—׳¨׳™׳"
      icon="נ×"
      functions={ACTIONS}
      accent="warning"
    />
  )
}
