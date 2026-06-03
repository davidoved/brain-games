import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: '׳׳™-׳™׳›׳•׳׳× ׳׳–׳”׳•׳×', despite: '׳—׳•׳©׳™׳ ׳×׳§׳™׳ ׳™׳', icon: 'ג“' },
  { name: 'Visual', desc: '׳׳™-׳–׳™׳”׳•׳™ ׳—׳–׳•׳×׳™', example: '׳›׳•׳¡ ג€” ׳׳ ׳׳–׳”׳” ׳׳׳¨׳•׳× ׳¨׳׳™׳™׳”', icon: 'נ‘ן¸' },
  { name: 'Tactile', desc: '׳׳™-׳–׳™׳”׳•׳™ ׳׳™׳©׳•׳©', test: '׳¢׳™׳ ׳™׳™׳ ׳¢׳¦׳•׳׳•׳× ג€” ׳׳ ׳׳–׳”׳”', icon: 'נ₪' },
  { name: 'Auditory', desc: '׳׳™-׳–׳™׳”׳•׳™ ׳©׳׳™׳¢׳×׳™', example: '׳׳ ׳׳–׳”׳” ׳¦׳׳™׳׳™׳', icon: 'נ‘‚' },
  { name: 'Parietal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™ + temporal', role: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳—׳•׳©׳™׳×', icon: 'נ§ ' },
]

export default function BrainAgnosia() {
  return (
    <BrainCard
      title="׳׳’׳ ׳•׳–׳™׳”"
      subtitle="׳׳ ׳׳›׳™׳¨ ׳׳” ׳©׳¨׳•׳׳™׳"
      icon="ג“"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
