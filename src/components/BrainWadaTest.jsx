import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Wada', desc: 'Intracarotid Amobarbital', method: '׳׳©׳›׳ ׳׳›׳׳™ ׳“׳', icon: 'נ’‰' },
  { name: 'Hemisphere', desc: '׳‘׳“׳™׳§׳× ׳—׳¦׳™׳™׳×', purpose: '׳׳™׳–׳” ׳—׳¦׳™׳™׳× ׳©׳•׳׳˜׳× ׳‘׳©׳₪׳”', icon: 'נ§ ' },
  { name: 'Memory', desc: '׳‘׳“׳™׳§׳× ׳–׳™׳›׳¨׳•׳', test: '׳׳‘׳—׳ ׳׳₪׳ ׳™ ׳ ׳™׳×׳•׳— ׳׳₪׳™׳׳₪׳¡׳™׳”', icon: 'נ§©' },
  { name: 'Language', desc: '׳©׳₪׳”', finding: '95% ׳™׳׳ ׳™׳™׳ = ׳©׳׳׳ ׳©׳•׳׳˜', icon: 'נ—£ן¸' },
  { name: 'Epilepsy', desc: '׳׳₪׳™׳׳₪׳¡׳™׳”', use: '׳”׳›׳ ׳” ׳׳›׳¨׳™׳×׳”', icon: 'ג¡' },
]

export default function BrainWadaTest() {
  return (
    <BrainCard
      title="׳׳‘׳—׳ ׳•׳׳“׳”"
      subtitle="׳׳”׳¨׳“׳™׳ ׳—׳¦׳™׳™׳× ׳׳—׳“"
      icon="נ’‰"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
