import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: '׳׳™-׳™׳›׳•׳׳× ׳׳‘׳¦׳¢ ׳×׳ ׳•׳¢׳”', despite: '׳‘׳¢׳™׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳×/׳—׳•׳©׳™׳•׳×', icon: 'ג‹' },
  { name: 'Ideomotor', desc: '׳׳ ׳׳‘׳™׳ ׳₪׳§׳•׳“׳”', example: '"׳ ׳©׳§ ׳׳× ׳”׳›׳•׳‘׳¢" ג€” ׳׳ ׳׳¦׳׳™׳—', icon: 'ג“' },
  { name: 'Constructional', desc: '׳§׳•׳©׳™ ׳‘׳‘׳ ׳™׳™׳”', example: '׳—׳׳•׳§׳× ׳¦׳•׳¨׳•׳×, ׳¦׳™׳•׳¨', icon: 'נ“' },
  { name: 'Left', desc: '׳₪׳’׳™׳¢׳” ׳‘׳׳•׳׳“ ׳”׳©׳׳׳׳™', cause: 'stroke ׳‘׳—׳¦׳™׳™׳× ׳™׳׳™׳', icon: 'נ§ ' },
  { name: 'Parietal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™', role: '׳×׳›׳ ׳•׳ ׳×׳ ׳•׳¢׳”', icon: 'נ¯' },
]

export default function BrainApraxia() {
  return (
    <BrainCard
      title="׳׳₪׳¨׳§׳¡׳™׳”"
      subtitle="׳™׳•׳“׳¢ ׳׳” ׳׳¢׳©׳•׳× ג€” ׳׳‘׳ ׳׳ ׳™׳›׳•׳"
      icon="ג‹"
      functions={ASPECTS}
      accent="success"
    />
  )
}
