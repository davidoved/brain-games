import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Vasopressin', desc: '׳•׳¡׳•׳₪׳¨׳¡׳™׳ ג€” hormone', role: 'synthesizes ADH for water retention', icon: 'נ’§' },
  { name: 'Oxytocin', desc: '׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” bonding', role: 'produces oxytocin for social bonding', icon: 'נ₪' },
  { name: 'Osmotic', desc: '׳׳•׳¡׳׳•׳˜׳™ ג€” sensing', role: 'detects blood osmolarity changes', icon: 'נ§×' },
  { name: 'Thirst', desc: '׳¦׳׳ ג€” drive', role: 'triggers thirst when plasma osmolality rises', icon: 'נ¥₪' },
  { name: 'Release', desc: '׳©׳—׳¨׳•׳¨ ג€” pituitary', role: 'axons project to posterior pituitary', icon: 'נ“₪' },
]

export default function BrainSupraopticNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳¢׳-׳¢׳™׳ ׳™"
      subtitle="Supraoptic Nucleus ג€” ׳׳₪׳¢׳ ׳”׳•׳¨׳׳•׳ ׳™ ׳׳¢׳ ׳”׳¢׳™׳."
      icon="נ’§"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
