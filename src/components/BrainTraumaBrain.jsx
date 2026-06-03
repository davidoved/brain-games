import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Concussion', desc: '׳–׳¢׳–׳•׳¢ ׳§׳ ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳ ׳₪׳’׳¢', duration: '׳©׳‘׳•׳¢׳•׳×-׳—׳•׳“׳©׳™׳', icon: 'ג¡' },
  { name: 'Contusion', desc: '׳—׳‘׳׳” ׳™׳©׳™׳¨׳” ג€” ׳“׳™׳׳•׳ ׳•׳ ׳₪׳™׳—׳•׳×', duration: '׳—׳•׳“׳©׳™׳', icon: 'נ”´' },
  { name: 'Diffuse Axonal', desc: '׳§׳¨׳™׳¢׳× ׳¡׳™׳‘׳™׳ ג€” ׳₪׳’׳™׳¢׳” ׳ ׳¨׳—׳‘׳×', duration: '׳׳¨׳•׳ ׳˜׳•׳•׳—', icon: 'נ”—' },
  { name: 'Chronic TBI', desc: 'CTE ג€” ׳׳₪׳’׳©׳™׳ ׳—׳•׳–׳¨׳™׳', duration: '׳©׳ ׳™׳', icon: 'נ“…' },
]

export default function BrainTraumaBrain() {
  return (
    <BrainCard
      title="׳₪׳’׳™׳¢׳× ׳׳•׳— ׳˜׳¨׳׳•׳׳˜׳™׳×"
      subtitle="TBI ג€” ׳¡׳•׳’׳™׳ ׳•׳×׳•׳¦׳׳•׳×"
      icon="נ¨"
      functions={TYPES}
      accent="accent"
    />
  )
}
