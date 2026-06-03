import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Focal Aware', desc: '׳”׳׳˜׳•׳₪׳ ׳¢׳¨ ׳•׳™׳•׳“׳¢ ג€” ׳₪׳¢׳™׳׳•׳× ׳—׳©׳׳׳™׳× ׳‘׳׳–׳•׳¨ ׳׳—׳“.', icon: 'ג¡' },
  { name: 'Focal Impaired', desc: '׳×׳•׳“׳¢׳” ׳׳•׳©׳₪׳¢׳× ג€” ׳׳•׳˜׳•׳׳˜׳™׳–׳׳™׳, ׳׳‘׳˜ ׳§׳₪׳•׳.', icon: 'נ‘ן¸' },
  { name: 'Absence', desc: '׳₪׳¨׳›׳•׳¡ ׳—׳¡׳¨ ג€” 10-20 ׳©׳ ׳™׳•׳×, ׳׳‘׳˜ ׳§׳₪׳•׳, ׳׳‘׳׳™ ׳×׳–׳•׳–׳”.', icon: 'ג¸ן¸' },
  { name: 'Tonic-Clonic', desc: '׳₪׳¨׳›׳•׳¡ ׳’׳“׳•׳ ג€” ׳׳×׳—, ׳¨׳¢׳“, ׳׳•׳‘׳“׳ ׳”׳›׳¨׳”.', icon: 'נ’¥' },
  { name: 'Myoclonic', desc: '׳”׳×׳›׳•׳•׳¦׳•׳™׳•׳× ׳§׳¦׳¨׳•׳× ג€” ׳©׳¨׳™׳¨׳™׳ ׳׳—׳“ ׳׳• ׳™׳•׳×׳¨.', icon: 'נ’×' },
]

export default function BrainEpilepsy() {
  return (
    <BrainCard
      title="׳׳₪׳™׳׳₪׳¡׳™׳”"
      subtitle="50 ׳׳™׳׳™׳•׳ ׳׳™׳© ׳‘׳¢׳•׳׳. ׳₪׳¨׳›׳•׳¡׳™׳ = ׳¡׳•׳’׳™׳ + ׳˜׳™׳₪׳•׳׳™׳."
      icon="ג¡"
      functions={TYPES}
      accent="warning"
    />
  )
}
