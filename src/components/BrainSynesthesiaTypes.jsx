import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Grapheme-color', desc: '׳׳•׳×׳™׳•׳× ׳•׳׳¡׳₪׳¨׳™׳ = ׳¦׳‘׳¢׳™׳', example: 'A = ׳׳“׳•׳, 7 = ׳›׳—׳•׳', icon: 'נ”₪' },
  { name: 'Chromesthesia', desc: '׳¦׳׳™׳׳™׳ = ׳¦׳‘׳¢׳™׳', example: '׳“׳• = ׳¦׳”׳•׳‘, ׳¡׳•׳ = ׳™׳¨׳•׳§', icon: 'נµ' },
  { name: 'Spatial sequence', desc: '׳׳¡׳₪׳¨׳™׳/׳–׳׳ = ׳׳™׳§׳•׳ ׳‘׳׳¨׳—׳‘', example: '׳™׳ ׳•׳׳¨ = ׳׳©׳׳׳, ׳“׳¦׳׳‘׳¨ = ׳׳™׳׳™׳', icon: 'נ“…' },
  { name: 'Number form', desc: '׳׳¡׳₪׳¨׳™׳ = ׳¦׳•׳¨׳•׳×', example: '1-10 = ׳׳“׳¨׳’׳”, 11-20 = ׳¢׳™׳’׳•׳', icon: 'נ”¢' },
  { name: 'Mirror touch', desc: '׳¨׳•׳׳™׳ ׳׳™׳©׳•׳© = ׳׳¨׳’׳™׳©׳™׳', example: '׳¨׳•׳׳™׳ ׳׳™׳©׳•׳© ׳—׳–׳§ = ׳׳¨׳’׳™׳©׳™׳', icon: 'ג‹' },
]

export default function BrainSynesthesiaTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳¡׳™׳ ׳¡׳×׳–׳™׳”"
      subtitle="׳—׳•׳©׳™׳ ׳׳©׳•׳׳‘׳™׳ ג€” 4% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”"
      icon="נˆ"
      functions={TYPES}
      accent="success"
    />
  )
}
