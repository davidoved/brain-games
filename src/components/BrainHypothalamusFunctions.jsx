import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Temperature', desc: 'thermoregulation ג€” 37ֲ°C', mechanism: 'sweating, shivering', icon: 'נ¡ן¸' },
  { name: 'Hunger', desc: 'arcuate nucleus ג€” POMC/NPY', mechanism: 'leptin, ghrelin', icon: 'נ½ן¸' },
  { name: 'Thirst', desc: 'osmoreceptors ג€” ADH', mechanism: 'vasopressin release', icon: 'נ’§' },
  { name: 'Circadian', desc: 'suprachiasmatic nucleus', mechanism: 'melatonin ג€” pineal', icon: 'ג°' },
  { name: 'Stress', desc: 'HPA axis ג€” CRH/ACTH', mechanism: 'cortisol ג€” adrenal', icon: 'ג¡' },
]

export default function BrainHypothalamusFunctions() {
  return (
    <BrainCard
      title="׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” ׳”׳•׳׳׳•׳¡׳˜׳–׳™׳¡"
      subtitle="5 ׳׳¢׳¨׳›׳•׳× ׳©׳׳•׳¨׳•׳× ׳¢׳ ׳”׳׳™׳–׳•׳"
      icon="נ§ "
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
