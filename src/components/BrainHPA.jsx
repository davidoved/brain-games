import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Axis', desc: 'Hypothalamic-Pituitary-Adrenal', chain: 'H ג†’ P ג†’ A', icon: 'ג¡' },
  { name: 'CRH', desc: 'Corticotropin Releasing Hormone', source: '׳”׳™׳₪׳•׳×׳׳׳•׳¡', icon: 'נ§¬' },
  { name: 'ACTH', desc: 'Adrenocorticotropic Hormone', source: 'Pituitary', icon: 'נ’‰' },
  { name: 'Cortisol', desc: '׳”׳•׳¨׳׳•׳ ׳¡׳˜׳¨׳¡', effect: '׳’׳׳•׳§׳•׳–, ׳“׳™׳›׳•׳™ ׳—׳™׳¡׳•׳', icon: 'נ”¥' },
  { name: 'Chronic', desc: '׳¡׳˜׳¨׳¡ ׳›׳¨׳•׳ ׳™', damage: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳×׳›׳•׳•׳¥', icon: 'ג ן¸' },
]

export default function BrainHPA() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ HPA"
      subtitle="׳׳¢׳¨׳›׳× ׳”׳¡׳˜׳¨׳¡ ׳©׳ ׳”׳’׳•׳£"
      icon="ג¡"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
