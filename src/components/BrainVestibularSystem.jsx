import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Balance', desc: '׳©׳™׳•׳•׳™ ׳׳©׳§׳', organ: '׳׳•׳–׳ ׳₪׳ ׳™׳׳™׳×', icon: 'ג–ן¸' },
  { name: 'Semicircular', desc: '׳×׳¢׳׳•׳× ׳—׳¦׳™-׳׳¢׳’׳׳™׳•׳×', function: '׳×׳׳•׳¦׳” ׳–׳•׳•׳™׳×׳™׳×', icon: 'נ”„' },
  { name: 'Otoliths', desc: '׳׳‘׳ ׳™ ׳׳•׳–׳', function: '׳›׳‘׳™׳“׳” + ׳×׳׳•׳¦׳” ׳§׳•׳•׳™׳×', icon: 'נ×¨' },
  { name: 'Cerebellum', desc: '׳׳•׳— ׳§׳˜׳', role: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳©׳ ׳©׳™׳•׳•׳™ ׳׳©׳§׳', icon: 'נ§ ' },
  { name: 'Space', desc: '׳×׳—׳•׳©׳× ׳׳™׳§׳•׳', result: '׳׳™׳₪׳” ׳”׳¨׳׳© ׳‘׳™׳—׳¡ ׳׳’׳•׳£', icon: 'נ€' },
]

export default function BrainVestibularSystem() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳©׳™׳•׳•׳™ ׳”׳׳©׳§׳"
      subtitle="׳”׳׳•׳–׳ ׳”׳₪׳ ׳™׳׳™׳× ג€” GPS ׳₪׳ ׳™׳׳™"
      icon="ג–ן¸"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
