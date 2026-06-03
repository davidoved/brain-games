import BrainCard from './BrainCard'

const SYSTEMS = [
  { name: '׳×׳™׳׳•׳¨׳™׳” ׳©׳ ׳×׳•׳“׳¢׳”', area: 'medial prefrontal, TPJ', what: '׳׳‘׳™׳ ׳׳” ׳׳—׳¨׳™׳ ׳—׳•׳©׳‘׳™׳', icon: 'נ§ ' },
  { name: '׳׳¨׳׳”', area: 'premotor, inferior parietal', what: '׳׳—׳§׳” ׳¨׳’׳©׳•׳× ׳•׳×׳ ׳•׳¢׳•׳×', icon: 'נ×' },
  { name: '׳×׳’׳׳•׳ ׳—׳‘׳¨׳×׳™', area: 'nucleus accumbens, septum', what: '׳”׳ ׳׳” ׳׳׳™׳ ׳˜׳¨׳׳§׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×', icon: 'נ₪' },
  { name: '׳›׳׳‘ ׳—׳‘׳¨׳×׳™', area: 'dorsal anterior cingulate', what: '׳“׳—׳™׳™׳” = ׳›׳׳‘ ׳₪׳™׳–׳™ ׳‘׳׳•׳—', icon: 'נ’”' },
  { name: '׳©׳₪׳”', area: 'Broca, Wernicke', what: '׳×׳§׳©׳•׳¨׳× ׳׳™׳׳•׳׳™׳×', icon: 'נ—£ן¸' },
]

export default function BrainSocialBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™"
      subtitle="׳׳¢׳¨׳›׳•׳× ׳—׳‘׳¨׳×׳™׳•׳× ׳‘׳׳•׳—"
      icon="נ₪"
      functions={SYSTEMS}
      accent="warning"
    />
  )
}
