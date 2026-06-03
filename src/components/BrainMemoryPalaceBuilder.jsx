import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Choose', desc: '׳‘׳—׳¨ ׳׳¨׳—׳‘', role: 'familiar rooms', icon: 'נ ' },
  { name: 'Route', desc: '׳”׳’׳“׳¨ ׳׳¡׳׳•׳', role: 'same direction', icon: 'נ—÷ן¸' },
  { name: 'Pegs', desc: '׳׳‘׳™׳–׳¨׳™ ׳–׳™׳›׳¨׳•׳', role: '01-99 system', icon: 'נ“' },
  { name: 'Encode', desc: '׳§׳•׳“׳“ ׳׳™׳“׳¢', role: 'vivid images', icon: 'נ–¼ן¸' }
]

export default function BrainMemoryPalaceBuilder() {
  return (
    <BrainCard
      title="׳‘׳•׳ ׳™ ׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳"
      subtitle="׳‘׳ ׳” ׳׳× ׳”׳׳¨׳׳•׳ ׳©׳׳."
      icon="נ—ן¸"
      functions={ITEMS}
      accent="primary"
    />
  )
}
