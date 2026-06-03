import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Surgery', desc: '׳›׳¨׳™׳×׳× ׳—׳¦׳™׳™׳×', remove: '׳׳• ׳ ׳™׳×׳•׳§ ג€” ׳—׳¦׳™׳™׳× ׳׳—׳“', icon: 'ג‚ן¸' },
  { name: 'Epilepsy', desc: '׳׳₪׳™׳׳₪׳¡׳™׳” ׳¢׳׳™׳“׳”', indication: 'Rasmussen encephalitis', icon: 'ג¡' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ׳™׳׳“׳™׳×', result: '׳—׳¦׳™׳™׳× ׳©׳ ׳©׳׳¨ ׳׳×׳₪׳§׳¡', icon: 'נ§ ' },
  { name: 'Adult', desc: '׳‘׳׳‘׳•׳’׳¨׳™׳', outcome: '׳ ׳›׳•׳× ׳—׳׳•׳¨׳” ׳™׳•׳×׳¨', icon: 'נ‘₪' },
  { name: 'Recovery', desc: '׳”׳×׳׳•׳©׳©׳•׳×', finding: '׳—׳׳§ ׳¢׳•׳‘׳“׳™׳, ׳”׳•׳׳›׳™׳, ׳׳“׳‘׳¨׳™׳', icon: 'ג…' },
]

export default function BrainHemispherectomy() {
  return (
    <BrainCard
      title="׳”׳׳™׳¡׳₪׳¨׳§׳˜׳•׳׳™׳”"
      subtitle="׳׳”׳¡׳™׳¨ ׳—׳¦׳™ ׳׳•׳—"
      icon="ג‚ן¸"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
