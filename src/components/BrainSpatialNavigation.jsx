import BrainCard from './BrainCard'

const SYSTEMS = [
  { name: 'Place Cells', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳™׳§׳•׳ ׳‘׳׳¨׳—׳‘', discovery: 'O\'Keefe ג€” Nobel 2014', icon: 'נ“' },
  { name: 'Grid Cells', desc: 'entorhinal ג€” ׳¨׳©׳× ׳׳©׳•׳©׳™׳', discovery: 'Moser ג€” Nobel 2014', icon: 'ג¬¡' },
  { name: 'Head Direction', desc: 'thalamus ג€” ׳›׳™׳•׳•׳ ׳”׳¨׳׳©', discovery: 'Taube', icon: 'נ§­' },
  { name: 'Boundary', desc: 'parasubiculum ג€” ׳§׳™׳¨׳•׳×, ׳’׳‘׳•׳׳•׳×', discovery: 'Lever', icon: 'נ§±' },
  { name: 'Cognitive Map', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳₪׳× ׳׳ ׳˜׳׳™׳×', discovery: 'Tolman ג€” rats', icon: 'נ—÷ן¸' },
]

export default function BrainSpatialNavigation() {
  return (
    <BrainCard
      title="׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™"
      subtitle="׳”׳׳•׳— ׳›-GPS ׳₪׳ ׳™׳׳™"
      icon="נ§­"
      functions={SYSTEMS}
      accent="primary"
    />
  )
}
