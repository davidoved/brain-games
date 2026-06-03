import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Sustained', desc: '׳§׳©׳‘ ׳׳×׳׳©׳ ג€” ׳©׳¢׳” ׳©׳ ׳¨׳™׳›׳•׳–', brain: 'locus coeruleus, PFC', example: '׳׳׳™׳“׳”, ׳ ׳”׳™׳’׳”', icon: 'ג±ן¸' },
  { name: 'Selective', desc: '׳‘׳—׳™׳¨׳” ג€” ׳׳×׳¢׳׳ ׳׳”׳©׳׳¨', brain: 'parietal cortex', example: '׳©׳™׳—׳” ׳‘׳¨׳¢׳©', icon: 'נ‘ן¸' },
  { name: 'Divided', desc: '׳׳•׳׳˜׳™-׳˜׳¡׳§׳™׳ ׳’ ג€” 2 ׳“׳‘׳¨׳™׳', brain: 'frontal-parietal', example: '׳ ׳”׳™׳’׳” + ׳©׳™׳—׳”', icon: 'ג¡' },
  { name: 'Alternating', desc: '׳׳—׳׳£ ׳‘׳™׳ ׳׳©׳™׳׳•׳×', brain: 'prefrontal ג€” switching', example: '׳×׳•׳¨׳ ׳•׳× ׳—׳™׳¨׳•׳', icon: 'נ”„' },
  { name: 'Focused', desc: '׳¨׳™׳›׳•׳– ׳׳׳ ג€” ׳׳§׳¡׳™׳׳׳™', brain: 'flow state', example: '׳›׳×׳™׳‘׳”, ׳×׳™׳›׳ ׳•׳×', icon: 'נ¯' },
]

export default function BrainAttentionTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳§׳©׳‘"
      subtitle="5 ׳¦׳•׳¨׳•׳× ׳©׳ ׳×׳©׳•׳׳× ׳׳‘"
      icon="נ‘ן¸"
      functions={TYPES}
      accent="success"
    />
  )
}
