import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Satiety', desc: '׳©׳•׳‘׳¢ ג€” center', role: '"satiety center" ג€” stops eating', icon: 'נ›‘' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” hyperphagia', role: 'VMH lesion ג†’ obesity/binge eating', icon: 'נ­' },
  { name: 'Glucose', desc: '׳’׳׳•׳§׳•׳– ג€” sensing', role: 'detects blood glucose levels', icon: 'נ§×' },
  { name: 'Fear', desc: '׳₪׳—׳“ ג€” regulation', role: 'VMH involved in defensive behaviors', icon: 'נ˜°' },
  { name: 'Sex', desc: '׳׳™׳ ג€” behavior', role: 'modulates sexual & maternal behavior', icon: 'ג₪ן¸' },
]

export default function BrainVentromedialHypothalamus() {
  return (
    <BrainCard
      title="׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳”׳‘׳˜׳ ׳™-׳׳“׳™׳׳׳™"
      subtitle="VMH ג€” ׳׳¨׳›׳– ׳”׳©׳•׳‘׳¢."
      icon="נ›‘"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
