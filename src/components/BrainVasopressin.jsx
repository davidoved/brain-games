import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Hormone', desc: 'ADH ג€” Anti-Diuretic', source: '׳”׳™׳₪׳•׳×׳׳׳•׳¡', icon: 'נ’§' },
  { name: 'Social', desc: '׳—׳‘׳¨׳×׳™׳•׳×', finding: 'monogamy in prairie voles', icon: 'נ’•' },
  { name: 'Memory', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳', type: '׳¨׳’׳©׳™, ׳׳¨׳—׳‘׳™', icon: 'נ§ ' },
  { name: 'Receptor', desc: 'V1a receptor', location: 'VTA + ventral pallidum', icon: 'נ¯' },
  { name: 'Autism', desc: '׳§׳©׳¨ ׳׳׳•׳˜׳™׳–׳', finding: '׳¨׳׳•׳× ׳-׳×׳§׳™׳ ׳•׳×', icon: 'ג ן¸' },
]

export default function BrainVasopressin() {
  return (
    <BrainCard
      title="׳•׳׳–׳•׳₪׳¨׳¡׳™׳"
      subtitle="׳”׳•׳¨׳׳•׳ ׳”׳—׳‘׳¨׳×׳™׳•׳×"
      icon="נ’§"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
