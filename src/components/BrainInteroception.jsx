import BrainCard from './BrainCard'

const SIGNALS = [
  { name: '׳“׳•׳₪׳§', icon: 'נ’“', check: '׳©׳™׳ ׳™׳“ ׳¢׳ ׳”׳׳‘ ג€” ׳¡׳₪׳•׳¨ 10 ׳₪׳¢׳™׳׳•׳×' },
  { name: '׳ ׳©׳™׳׳”', icon: 'נ«', check: '׳©׳™׳ ׳™׳“ ׳¢׳ ׳”׳‘׳˜׳ ג€” ׳”׳¨׳’׳© ׳׳× ׳”׳ ׳©׳™׳׳”' },
  { name: '׳¨׳¢׳‘', icon: 'נ½ן¸', check: '׳‘׳“׳•׳§ ג€” ׳”׳׳ ׳׳×׳” ׳¨׳¢׳‘ ׳׳• ׳׳©׳•׳¢׳׳?' },
  { name: '׳¢׳™׳™׳₪׳•׳×', icon: 'נ˜´', check: '׳”׳׳ ׳”׳¢׳™׳ ׳™׳™׳ ׳›׳‘׳“׳•׳× ׳׳• ׳©׳–׳• ׳¨׳§ ׳©׳¢׳”?' },
  { name: '׳׳×׳—', icon: 'נ˜°', check: '׳”׳׳ ׳”׳›׳×׳₪׳™׳™׳ ׳¦׳׳•׳“׳•׳× ׳׳׳•׳–׳ ׳™׳™׳?' },
]

export default function BrainInteroception() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”"
      subtitle="׳”׳׳–׳ ׳׳’׳•׳£ ׳©׳׳"
      icon="נ«€"
      functions={SIGNALS}
      accent="accent"
    />
  )
}
