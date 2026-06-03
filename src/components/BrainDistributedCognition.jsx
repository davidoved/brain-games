import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Distributed', desc: '׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳‘׳•׳–׳¨׳×', principle: '׳׳¢׳¨׳›׳•׳× ׳—׳•׳©׳‘׳•׳×', icon: 'נ' },
  { name: 'Hutchins', desc: 'Edwin Hutchins', example: '׳ ׳•׳•׳˜׳™׳ ׳¢׳ ׳¡׳₪׳™׳ ׳”', icon: 'נ¢' },
  { name: 'Artifacts', desc: '׳—׳₪׳¦׳™׳ ׳›׳—׳׳§', example: '׳›׳¨׳˜׳™׳¡ ׳ ׳™׳•׳•׳˜, ׳׳—׳©׳‘', icon: 'נ“‹' },
  { name: 'Social', desc: '׳—׳׳•׳§׳” ׳—׳‘׳¨׳×׳™׳×', mechanism: '׳׳ ׳©׳™׳ ׳׳©׳׳™׳׳™׳ ׳™׳“׳¢', icon: 'נ‘¥' },
  { name: 'System', desc: '׳׳¢׳¨׳›׳× ׳©׳׳׳”', bigger: '׳¡׳›׳•׳ ׳”׳—׳׳§׳™׳', icon: 'ג™ן¸' },
]

export default function BrainDistributedCognition() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳‘׳•׳–׳¨׳×"
      subtitle="׳—׳©׳™׳‘׳” ׳‘׳™׳ ׳׳ ׳©׳™׳ ׳•׳›׳׳™׳"
      icon="נ"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
