import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Operation', desc: '׳₪׳×׳•׳¨ ׳×׳¨׳’׳™׳', task: '׳–׳›׳•׳¨ ׳׳™׳׳”', icon: 'נ”¢' },
  { name: 'Math', desc: '׳—׳™׳©׳•׳‘ + ׳׳—׳¡׳•׳', difficulty: '׳¢׳•׳׳¡ ׳›׳₪׳•׳', icon: 'ג—' },
  { name: 'Turner', desc: 'Turner & Engle', year: '1989', icon: 'נ”¬' },
  { name: 'Domain', desc: '׳ ׳™׳™׳˜׳¨׳׳™ ׳×׳—׳•׳', advantage: '׳׳ ׳×׳׳•׳™ ׳©׳₪׳”', icon: 'נ¯' },
  { name: 'Gf', desc: 'correlated ׳¢׳ Gf', finding: 'IQ ׳ ׳•׳–׳׳™', icon: 'נ§ ' },
]

export default function BrainOperationSpan() {
  return (
    <BrainCard
      title="Operation Span"
      subtitle="׳—׳©׳‘, ׳–׳›׳•׳¨, ׳—׳–׳•׳¨"
      icon="נ”¢"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
