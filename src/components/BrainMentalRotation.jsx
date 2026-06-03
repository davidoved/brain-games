import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Rotate', desc: '׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™', task: '׳”׳׳ ׳–׳”׳”?', icon: 'נ”„' },
  { name: 'Angle', desc: '׳–׳•׳•׳™׳× ׳”׳¡׳™׳‘׳•׳‘', effect: '׳™׳•׳×׳¨ ׳–׳׳ = ׳–׳•׳•׳™׳× ׳’׳“׳•׳׳” ׳™׳•׳×׳¨', icon: 'ג¬†ן¸' },
  { name: 'Gender', desc: '׳”׳‘׳“׳ ׳׳’׳“׳¨׳™', finding: '׳’׳‘׳¨׳™׳ ׳׳”׳™׳¨׳™׳ ׳™׳•׳×׳¨', icon: 'ג₪' },
  { name: 'Parital', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™', role: '׳׳¨׳—׳‘ ׳•׳¡׳™׳‘׳•׳‘', icon: 'נ§ ' },
  { name: 'Training', desc: '׳׳™׳׳•׳ ׳׳©׳—׳§׳™ ׳•׳™׳“׳׳•', result: '׳׳©׳×׳₪׳¨ ׳‘׳׳©׳™׳׳•׳× ׳׳¨׳—׳‘׳™׳•׳×', icon: 'נ®' },
]

export default function BrainMentalRotation() {
  return (
    <BrainCard
      title="׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™"
      subtitle="׳׳¡׳•׳‘׳‘ ׳‘׳¨׳׳©"
      icon="נ”„"
      functions={ASPECTS}
      accent="success"
    />
  )
}
