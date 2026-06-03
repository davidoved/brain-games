import BrainCard from './BrainCard'

const CATEGORIES = [
  { name: '׳¢׳•׳‘׳“׳•׳×', desc: '׳™׳“׳¢ ׳›׳׳׳™ ג€” ׳‘׳™׳¨׳× ׳¦׳¨׳₪׳× = ׳₪׳¨׳™׳–', example: 'World knowledge', icon: 'נ“' },
  { name: '׳׳•׳©׳’׳™׳', desc: '׳§׳˜׳’׳•׳¨׳™׳•׳× ג€” ׳›׳׳‘, ׳—׳×׳•׳ = ׳—׳™׳•׳× ׳׳—׳׳“', example: 'Categorization', icon: 'נ·ן¸' },
  { name: '׳©׳₪׳”', desc: '׳׳™׳׳™׳, ׳“׳§׳“׳•׳§, ׳׳©׳׳¢׳•׳×', example: 'Lexical knowledge', icon: 'נ—£ן¸' },
  { name: '׳¡׳›׳׳˜׳™', desc: '׳×׳‘׳ ׳™׳•׳× ג€” ׳׳™׳ ׳“׳‘׳¨׳™׳ ׳¢׳•׳‘׳“׳™׳', example: 'Scripts, schemas', icon: 'נ“‹' },
  { name: '׳›׳׳׳™', desc: '׳—׳•׳§׳™׳ ג€” 2+2=4, E=mcֲ²', example: 'Mathematical, scientific', icon: 'נ”¢' },
]

export default function BrainFactMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™"
      subtitle="׳™׳“׳¢ ׳›׳׳׳™ ג€” ׳¢׳•׳‘׳“׳•׳× ׳•׳׳•׳©׳’׳™׳"
      icon="נ“–"
      functions={CATEGORIES}
      accent="accent"
    />
  )
}
