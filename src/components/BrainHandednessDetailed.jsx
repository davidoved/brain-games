import BrainCard from './BrainCard'

const ASPECTS = [
  { name: '׳ateralization', desc: '90% ׳™׳׳™׳ ג€” ׳©׳׳׳ ׳׳•׳—׳™', left: 'logic, language', right: 'spatial, emotion', icon: 'נ§ ' },
  { name: 'Corpus Callosum', desc: '׳¡׳™׳‘׳™׳ ׳׳—׳‘׳¨׳™׳ ג€” ׳×׳§׳©׳•׳¨׳×', left_hand: '׳™׳•׳×׳¨ ׳¡׳™׳‘׳™׳?', evidence: 'mixed', icon: 'נ”—' },
  { name: 'Language', desc: '95% ׳™׳׳ ׳™ ג€” ׳©׳׳׳ ׳׳“׳‘׳¨', left_hand: '40% ׳©׳׳׳ ג€” ׳’׳ ׳™׳׳™׳', evidence: 'less lateralized', icon: 'נ—£ן¸' },
  { name: 'Creativity', desc: '׳©׳׳׳׳™׳™׳ ׳™׳¦׳™׳¨׳×׳™׳™׳?', left_hand: '׳™׳•׳×׳¨ divergent', evidence: '׳‘׳™׳ ׳•׳ ׳™', icon: 'נ’¡' },
  { name: 'Sports', desc: '׳™׳×׳¨׳•׳ ׳‘׳©׳׳׳ ג€” tennis, boxing', left_hand: 'surprise element', evidence: '׳׳•׳›׳—', icon: 'ג½' },
]

export default function BrainHandednessDetailed() {
  return (
    <BrainCard
      title="׳™׳“׳™׳•׳× ׳•׳׳•׳—"
      subtitle="׳™׳׳™׳/׳©׳׳׳ ג€” ׳”׳”׳‘׳“׳ ׳”׳׳•׳—׳™"
      icon="ג‹"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
