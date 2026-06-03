import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Omega-3', desc: 'DHA', role: 'neuroplasticity', icon: 'נ' },
  { name: 'Antioxidants', desc: '׳ ׳•׳’׳“׳™ ׳—׳׳¦׳•׳', role: 'protect neurons', icon: 'נ«' },
  { name: 'B Vitamins', desc: 'B6, B9, B12', role: 'myelin synthesis', icon: 'נ’' },
  { name: 'Gut-Brain', desc: '׳¦׳™׳¨ ׳”׳׳¢׳™-׳׳•׳—', role: 'microbiome', icon: 'נ¦ ' }
]

export default function BrainNutritionQuiz() {
  return (
    <BrainCard
      title="׳—׳™׳“׳•׳ ׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×"
      subtitle="׳‘׳“׳•׳§ ׳™׳“׳¢ ׳¢׳ ׳׳–׳•׳."
      icon="נ¥—"
      functions={ITEMS}
      accent="warning"
    />
  )
}
