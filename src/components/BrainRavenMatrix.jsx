import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Pattern', desc: '׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡', type: '׳—׳–׳•׳×׳™-׳׳¨׳—׳‘׳™', icon: 'נ§©' },
  { name: 'Relation', desc: '׳™׳—׳¡׳™׳ ׳‘׳™׳ ׳¦׳•׳¨׳•׳×', examples: '׳”׳•׳¡׳₪׳”, ׳—׳™׳¡׳•׳¨, ׳©׳™׳§׳•׳£', icon: 'נ”—' },
  { name: 'g', desc: '׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳›׳׳׳™׳×', measure: '׳׳‘׳—׳ ׳×׳¨׳‘׳•׳×׳™-׳ ׳™׳™׳˜׳¨׳׳™', icon: 'נ§ ' },
  { name: 'Matrices', desc: '3x3', missing: '׳—׳¡׳¨׳” ׳×׳ ׳׳—׳×', icon: 'נ”¢' },
  { name: 'Fluid', desc: '׳—׳©׳™׳‘׳” ׳ ׳•׳–׳׳™׳×', relation: '׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× ׳—׳“׳©', icon: 'נ’§' },
]

export default function BrainRavenMatrix() {
  return (
    <BrainCard
      title="Raven Matrices"
      subtitle="׳”׳©׳׳ ׳׳× ׳”׳“׳₪׳•׳¡"
      icon="נ§©"
      functions={ASPECTS}
      accent="success"
    />
  )
}
