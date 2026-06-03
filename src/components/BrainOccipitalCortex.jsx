import BrainCard from './BrainCard'

const STREAMS = [
  { name: '׳–׳¨׳ dorsal', desc: '"׳׳™׳₪׳”" ג€” ׳׳™׳§׳•׳ ׳•׳×׳ ׳•׳¢׳” ׳‘׳׳¨׳—׳‘', icon: 'נ“' },
  { name: '׳–׳¨׳ ventral', desc: '"׳׳”" ג€” ׳–׳™׳”׳•׳™ ׳¦׳•׳¨׳•׳× ׳•׳₪׳¨׳™׳˜׳™׳', icon: 'נ”' },
  { name: '׳¢׳™׳‘׳•׳“ ׳¦׳‘׳¢', desc: 'V4 ג€” ׳׳₪׳¨׳™׳“ ׳•׳׳¢׳‘׳“ ׳¦׳‘׳¢׳™׳', icon: 'נ¨' },
  { name: '׳×׳ ׳•׳¢׳”', desc: 'V5/MT ג€” ׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳×׳ ׳•׳¢׳”', icon: 'נƒ' },
]

export default function BrainOccipitalCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳§׳¡׳™׳₪׳™׳˜׳׳™"
      subtitle="׳¢׳™׳‘׳•׳“ ׳¨׳׳™׳™׳” ׳•׳×׳₪׳™׳¡׳” ׳—׳–׳•׳×׳™׳×"
      icon="נ‘ן¸"
      functions={STREAMS}
      accent="teal"
    />
  )
}
