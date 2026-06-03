import BrainCard from './BrainCard'

const STRAINS = [
  { name: 'Lactobacillus', effect: 'GABA ג€” ׳¨׳’׳™׳¢׳”, ׳—׳¨׳“׳” ׳₪׳—׳•׳×', source: '׳™׳•׳’׳•׳¨׳˜, ׳›׳‘׳•׳©׳™׳', icon: 'נ¥›' },
  { name: 'Bifidobacterium', effect: 'cortisol ג†“ ג€” ׳׳—׳¥ ׳₪׳—׳•׳×', source: '׳—׳׳‘, ׳₪׳¨׳•׳‘׳™׳•׳˜׳™׳§׳”', icon: 'נ¼' },
  { name: 'Lactobacillus rhamnosus', effect: 'GABA receptors ג€” ׳“׳™׳›׳׳•׳', source: '׳׳—׳§׳¨׳™׳ ג€” mice', icon: 'נ§×' },
  { name: 'Bifidobacterium longum', effect: 'cortisol ג†“ ג€” stress', source: '׳׳—׳§׳¨ ׳׳ ׳•׳©׳™', icon: 'נ§˜' },
  { name: 'Clostridium', effect: 'propionate ג€” BBB', source: '׳¡׳™׳‘׳™׳ ׳×׳–׳•׳ ׳×׳™׳™׳', icon: 'נ¾' },
]

export default function BrainMicrobiomeStrains() {
  return (
    <BrainCard
      title="׳—׳™׳™׳“׳§׳™ ׳׳¢׳™׳™׳ ׳•׳׳•׳—"
      subtitle="psychobiotics ג€” ׳₪׳¨׳•׳‘׳™׳•׳˜׳™׳§׳” ׳׳ ׳₪׳©"
      icon="נ¦ "
      functions={STRAINS}
      accent="primary"
    />
  )
}
