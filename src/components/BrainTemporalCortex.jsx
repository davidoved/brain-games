import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳', desc: '׳׳׳—׳¡׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳₪׳™׳–׳•׳“׳™׳™׳ ׳•׳¡׳׳ ׳˜׳™׳™׳', icon: 'נ“' },
  { name: '׳©׳₪׳” ׳•׳“׳™׳‘׳•׳¨', desc: 'Wernicke ג€” ׳”׳‘׳ ׳× ׳©׳₪׳” ׳׳“׳•׳‘׳¨׳×', icon: 'נ—£ן¸' },
  { name: '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', desc: 'Fusiform Face Area ג€” ׳׳–׳”׳” ׳₪׳ ׳™׳', icon: 'נ˜' },
  { name: '׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳”', desc: '׳׳₪׳¢׳ ׳— ׳¦׳׳™׳׳™׳, ׳׳™׳׳™׳ ׳•׳׳•׳–׳™׳§׳”', icon: 'נµ' },
]

export default function BrainTemporalCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳˜׳׳₪׳•׳¨׳׳™"
      subtitle="׳–׳™׳›׳¨׳•׳, ׳©׳₪׳” ׳•׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳"
      icon="נ“"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
