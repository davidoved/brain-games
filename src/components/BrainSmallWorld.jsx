import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'SmallWorld', desc: '׳¢׳•׳׳ ׳§׳˜׳', property: 'short path + high clustering', icon: 'נ' },
  { name: 'WattsStrogatz', desc: 'Watts-Strogatz 1998', model: 'regular ג†’ random', icon: 'נ“' },
  { name: 'Brain', desc: '׳”׳׳•׳— ׳›׳¢׳•׳׳ ׳§׳˜׳', finding: 'high efficiency + low wiring', icon: 'נ§ ' },
  { name: 'SixDegrees', desc: '6 ׳׳¢׳׳•׳× ׳”׳₪׳¨׳“׳”', example: 'Karinthy 1929', icon: 'נ‘¥' },
  { name: 'Disease', desc: '׳”׳₪׳¨׳¢׳•׳×', change: 'small-world ׳ ׳©׳‘׳¨', icon: 'ג ן¸' },
]

export default function BrainSmallWorld() {
  return (
    <BrainCard
      title="׳¢׳•׳׳ ׳§׳˜׳"
      subtitle="׳׳¡׳׳•׳׳™׳ ׳§׳¦׳¨׳™׳, ׳¦׳‘׳™׳¨׳” ׳’׳‘׳•׳”׳”"
      icon="נ"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
