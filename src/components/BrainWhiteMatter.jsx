import BrainCard from './BrainCard'

const TRACTS = [
  { name: 'Corpus Callosum', desc: '300 ׳׳™׳׳™׳•׳ ׳¡׳™׳‘׳™׳ ג€” ׳׳—׳‘׳¨ ׳׳× ׳©׳×׳™ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳×.', icon: 'נ”€', size: '10 ׳¡"׳' },
  { name: 'Internal Capsule', desc: '׳©׳¢׳¨ ׳¨׳׳©׳™ ג€” ׳׳¢׳‘׳™׳¨ ׳׳•׳×׳•׳× ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳×׳—׳•׳©׳×׳™׳™׳.', icon: 'נ×', size: '2.5 ׳¡"׳' },
  { name: 'Arcuate Fasciculus', desc: '׳׳—׳‘׳¨ Broca ׳•-Wernicke ג€” ׳©׳₪׳”.', icon: 'נ’¬', size: '8 ׳¡"׳' },
  { name: 'Optic Radiation', desc: '׳׳•׳׳™׳ ׳׳™׳“׳¢ ׳—׳–׳•׳×׳™ ׳׳”׳×׳׳׳•׳¡ ׳׳§׳׳™׳₪׳” ׳”׳¨׳׳™׳™׳”.', icon: 'נ‘ן¸', size: '5 ׳¡"׳' },
  { name: 'Corticospinal', desc: '׳׳¡׳׳•׳ ׳×׳ ׳•׳¢׳” ׳¨׳׳©׳™ ג€” ׳§׳׳™׳₪׳” ׳׳—׳•׳˜ ׳”׳©׳“׳¨׳”.', icon: 'נƒ', size: '׳¢׳“ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”' },
]

export default function BrainWhiteMatter() {
  return (
    <BrainCard
      title="׳—׳•׳׳¨ ׳׳‘׳"
      subtitle="׳¡׳™׳‘׳™ ׳׳™׳׳׳™׳ ג€” 40% ׳׳ ׳₪׳— ׳”׳׳•׳—. ׳׳”׳™׳¨׳•׳×: 120 ׳/׳©."
      icon="ג×"
      functions={TRACTS}
      accent="accent"
    />
  )
}
