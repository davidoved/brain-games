import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Ataxia', desc: '׳—׳•׳¡׳¨ ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”', symptom: '׳”׳׳™׳›׳” ׳׳ ׳™׳¦׳™׳‘׳”', icon: 'נ¶' },
  { name: 'Speech', desc: '׳“׳™׳‘׳•׳¨ ׳׳¢׳•׳•׳×', pattern: 'scanned speech', icon: 'נ—£ן¸' },
  { name: 'Nystagmus', desc: '׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳׳ ׳¨׳¦׳•׳ ׳™׳•׳×', effect: '׳‘׳—׳™׳׳”, ׳¡׳—׳¨׳—׳•׳¨׳×', icon: 'נ‘ן¸' },
  { name: 'Causes', desc: '׳¡׳™׳‘׳•׳×', examples: 'Friedreich, stroke, MS', icon: 'נ”¬' },
  { name: 'Cerebellum', desc: '׳׳•׳— ׳§׳˜׳', role: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” + ׳×׳–׳׳•׳', icon: 'נ§ ' },
]

export default function BrainCerebellarAtaxia() {
  return (
    <BrainCard
      title="׳׳˜׳§׳¡׳™׳” ׳¦׳¨׳‘׳¨׳׳™׳×"
      subtitle="׳›׳©׳”׳׳•׳— ׳§׳˜׳ ׳׳ ׳׳ ׳×׳‘"
      icon="נ¶"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
