import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳¨׳©׳×׳™׳×', what: '׳×׳׳™ rod/cone ג†’ ׳×׳׳™ ׳’׳ ׳’׳׳™׳•׳', icon: 'נ‘ן¸' },
  { name: '׳¢׳¦׳‘ ׳”׳¨׳׳™׳™׳”', what: '׳¡׳™׳‘׳™׳ ׳¢׳¦׳‘׳™׳™׳ ג†’ ׳×׳׳׳•׳¡', icon: 'נ”—' },
  { name: 'LGN', what: '׳×׳׳׳•׳¡ ג€” ׳׳׳¡׳¨ ׳¨׳׳©׳•׳', icon: 'נ‰' },
  { name: 'V1', what: '׳§׳׳™׳₪׳” ׳¨׳§׳×׳™׳× ׳¨׳׳©׳™׳× ג€” ׳§׳•׳™׳, ׳¦׳•׳¨׳•׳×', icon: 'נ¨' },
  { name: 'V2-V5', what: '׳¢׳™׳‘׳•׳“ ׳׳×׳§׳“׳ ג€” ׳¦׳‘׳¢, ׳×׳ ׳•׳¢׳”, ׳¢׳•׳׳§', icon: 'נ”' },
]

export default function BrainVisualPathway() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳¨׳׳™׳™׳”"
      subtitle="׳׳”׳¢׳™׳ ׳׳§׳׳™׳₪׳”"
      icon="נ‘ן¸"
      functions={STAGES}
      accent="accent"
    />
  )
}
