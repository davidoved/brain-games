import BrainCard from './BrainCard'

const AREAS = [
  { name: 'Broca', func: '׳™׳™׳¦׳•׳¨ ׳“׳™׳‘׳•׳¨', location: '׳׳•׳ ׳” ׳§׳“׳׳™׳× ׳©׳׳׳׳™׳×', damage: '׳׳₪׳¨׳–׳™׳” ג€” ׳׳‘׳™׳ ׳™׳ ׳׳ ׳׳ ׳׳“׳‘׳¨׳™׳', icon: 'נ—£ן¸' },
  { name: 'Wernicke', func: '׳”׳‘׳ ׳× ׳©׳₪׳”', location: '׳׳•׳ ׳” ׳¨׳§׳×׳™׳× ׳©׳׳׳׳™׳×', damage: '׳׳“׳‘׳¨׳™׳ ׳׳ ׳׳ ׳׳‘׳™׳ ׳™׳', icon: 'נ‘‚' },
  { name: 'Angular Gyrus', func: '׳§׳©׳¨ ׳‘׳™׳ ׳׳™׳׳™׳ ׳׳׳©׳׳¢׳•׳×', location: '׳׳•׳ ׳” ׳§׳•׳“׳§׳•׳“׳™׳×', damage: '׳׳׳§׳¡׳™׳” ג€” ׳§׳•׳©׳™ ׳‘׳§׳¨׳™׳׳”', icon: 'נ”—' },
  { name: 'Arcuate Fasciculus', func: '׳—׳™׳‘׳•׳¨ ׳‘׳™׳ Broca ׳-Wernicke', location: '׳¡׳™׳‘׳™ ׳—׳™׳‘׳•׳¨', damage: '׳§׳•׳©׳™ ׳‘׳—׳–׳¨׳” ׳¢׳ ׳׳™׳׳™׳', icon: 'ג†”ן¸' },
]

export default function BrainLanguageAreas() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨׳™ ׳©׳₪׳”"
      subtitle=""
      icon="נ—£ן¸"
      functions={AREAS}
      accent="warning"
    />
  )
}
