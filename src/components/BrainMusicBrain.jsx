import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: '׳§׳¦׳‘', area: 'basal ganglia, cerebellum', what: '׳×׳—׳•׳©׳× ׳–׳׳ ׳•׳₪׳¢׳™׳׳”', icon: 'נ¥' },
  { name: '׳׳׳•׳“׳™׳”', area: '׳׳•׳–׳ ׳™׳™׳ ׳™׳׳ ׳™׳•׳×', what: '׳×׳‘׳ ׳™׳•׳× ׳¦׳׳™׳', icon: 'נµ' },
  { name: '׳”׳¨׳׳•׳ ׳™׳”', area: 'prefrontal cortex', what: '׳™׳—׳¡׳™׳ ׳‘׳™׳ ׳¦׳׳™׳׳™׳', icon: 'נ¹' },
  { name: '׳¨׳’׳©', area: '׳׳׳™׳’׳“׳׳”, nucleus accumbens', what: '׳“׳•׳₪׳׳™׳ ׳•׳×׳’׳׳•׳', icon: 'נ˜' },
  { name: '׳–׳™׳›׳¨׳•׳', area: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', what: '׳©׳™׳¨׳™׳ ׳׳§׳©׳¨׳™׳ ׳׳׳™׳¨׳•׳¢׳™׳', icon: 'נ“–' },
]

export default function BrainMusicBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳׳•׳–׳™׳§׳׳™"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳©׳•׳׳¢ ׳׳•׳–׳™׳§׳”"
      icon="נµ"
      functions={ELEMENTS}
      accent="warning"
    />
  )
}
