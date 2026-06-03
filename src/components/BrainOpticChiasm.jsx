import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Crossing', desc: '׳¦׳•׳׳¢ ג€” hemidecussation', role: 'nasal retinas cross ג€” temporal stay', icon: 'ג•' },
  { name: 'Visual Field', desc: '׳©׳“׳” ׳¨׳׳™׳™׳” ג€” mapping', role: 'left world ג†’ right cortex', icon: 'נ—÷ן¸' },
  { name: 'Bitemporal', desc: '׳‘׳™׳˜׳׳₪׳•׳¨׳ ג€” hemianopia', role: 'pituitary tumor ג€” chiasm compression', icon: 'נ‘ן¸' },
  { name: 'Depth', desc: '׳¢׳•׳׳§ ג€” stereopsis', role: 'both eyes ג†’ combined 3D', icon: 'נ‘€' },
  { name: 'Albinism', desc: '׳׳׳‘׳™׳ ׳™׳–׳ ג€” misrouting', role: 'too much crossing ג€” visual deficit', icon: 'נ”€' },
]

export default function BrainOpticChiasm() {
  return (
    <BrainCard
      title="׳¦׳•׳׳× ׳”׳¨׳׳™׳™׳”"
      subtitle="׳”׳¦׳˜׳׳‘׳•׳× ׳¢׳¦׳‘׳™ ׳”׳¨׳׳™׳™׳” ג€” ׳׳₪׳×׳— ׳׳©׳“׳” ׳”׳¨׳׳™׳™׳”."
      icon="ג•"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
