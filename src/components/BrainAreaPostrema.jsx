import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Vomit', desc: '׳”׳§׳׳” ג€” emetic center', role: 'chemoreceptor trigger zone ג€” CTZ', icon: 'נ₪¢' },
  { name: 'BBB Gap', desc: '׳—׳¡׳ ׳“׳-׳׳•׳— ג€” ׳₪׳’׳•׳', role: 'detects toxins in blood', icon: 'נ©¸' },
  { name: 'Chemo', desc: '׳›׳™׳׳•׳×׳¨׳₪׳™׳” ג€” nausea', role: 'cisplatin triggers ג€” antiemetics', icon: 'נ’' },
  { name: 'Hormones', desc: '׳”׳•׳¨׳׳•׳ ׳™׳ ג€” sensing', role: 'angiotensin II ג†’ thirst', icon: 'נ¡ן¸' },
  { name: 'Neurogenesis', desc: '׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” stem cells', role: 'adult stem cells ג€” repair', icon: 'נ±' },
]

export default function BrainAreaPostrema() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨ ׳”׳₪׳•׳¡׳˜׳¨׳׳”"
      subtitle="׳”׳׳§׳•׳ ׳©׳‘׳•׳“׳§ ׳¨׳¢׳׳™׳ ׳‘׳“׳ ג€” ׳׳₪׳¢׳™׳ ׳”׳§׳׳”."
      icon="נ«"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
