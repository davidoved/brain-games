import BrainCard from './BrainCard'

const LAYERS = [
  { name: 'I', desc: '׳©׳›׳‘׳” ׳׳•׳׳§׳•׳׳¨׳™׳× ג€” ׳¡׳™׳‘׳™׳ ׳•׳×׳׳™ ׳’׳׳™׳”', cells: '׳׳¢׳˜ ׳×׳׳™׳', icon: '1ן¸גƒ£' },
  { name: 'II-III', desc: '׳©׳›׳‘׳•׳× ׳—׳™׳¦׳•׳ ׳™׳•׳× ג€” ׳§׳׳˜ ׳׳—׳•׳©׳™׳ ׳׳—׳¨׳™׳', cells: '׳₪׳™׳¨׳׳™׳“׳•׳× ׳§׳˜׳ ׳•׳×', icon: '2ן¸גƒ£' },
  { name: 'IV', desc: '׳©׳›׳‘׳” ׳’׳¨׳ ׳•׳׳¨׳™׳× ג€” ׳§׳׳˜ ׳×׳׳׳•׳¡׳™', cells: 'stellate', icon: '4ן¸גƒ£' },
  { name: 'V', desc: '׳©׳›׳‘׳” ׳₪׳ ׳™׳׳™׳× ג€” ׳₪׳׳˜ ׳׳׳•׳— ׳”׳׳×׳׳', cells: '׳₪׳™׳¨׳׳™׳“׳•׳× ׳’׳“׳•׳׳•׳×', icon: '5ן¸גƒ£' },
  { name: 'VI', desc: '׳©׳›׳‘׳” ׳¨׳‘-׳¦׳•׳¨׳×׳™׳× ג€” ׳₪׳׳˜ ׳׳×׳׳׳•׳¡', cells: '׳₪׳™׳¨׳׳™׳“׳•׳× ׳׳©׳×׳ ׳•׳×', icon: '6ן¸גƒ£' },
]

export default function BrainCerebralCortex() {
  return (
    <BrainCard
      title="׳§׳׳™׳₪׳× ׳”׳׳•׳—"
      subtitle="6 ׳©׳›׳‘׳•׳× ג€” ׳׳‘׳ ׳” ׳•׳×׳₪׳§׳•׳“"
      icon="נ§ "
      functions={LAYERS}
      accent="coral"
    />
  )
}
