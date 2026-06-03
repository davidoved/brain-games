import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Loci', desc: '׳©׳™׳˜׳× ׳”׳׳§׳•׳׳•׳×', role: 'ancient Greece spatial', icon: 'נ“' },
  { name: 'Journey', desc: '׳׳¡׳¢ ׳׳•׳›׳¨', role: 'place images on route', icon: 'נ¶' },
  { name: 'Vivid', desc: '׳×׳׳•׳ ׳•׳× ׳‘׳•׳׳˜׳•׳×', role: 'absurd & emotional', icon: 'נ¨' },
  { name: 'Review', desc: '׳—׳–׳¨׳”', role: 'spaced repetition', icon: 'נ”„' }
]

export default function BrainMemoryPalace() {
  return (
    <BrainCard
      title="׳׳¨׳׳•׳ ׳”׳–׳™׳›׳¨׳•׳"
      subtitle="׳׳¨׳—׳‘ ׳׳•׳›׳¨ ׳׳׳—׳¡׳•׳."
      icon="נ›ן¸"
      functions={ITEMS}
      accent="accent"
    />
  )
}
