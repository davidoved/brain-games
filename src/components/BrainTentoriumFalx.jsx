import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Tentorium', desc: '׳׳•׳”׳ ג€” tent', role: 'separates cerebellum from cerebrum', icon: 'ג›÷' },
  { name: 'Falx', desc: '׳׳’׳ ג€” sickle', role: 'separates cerebral hemispheres', icon: 'ג”ן¸' },
  { name: 'Dura', desc: '׳“׳•׳¨׳” ג€” mater', role: 'both are folds of dura mater', icon: 'נ›¡ן¸' },
  { name: 'Herniation', desc: '׳”׳¨׳ ׳™׳™׳” ג€” danger', role: 'brain herniation under tentorium = fatal', icon: 'נ¨' },
  { name: 'Support', desc: '׳×׳׳™׳›׳” ג€” structural', role: 'support & stabilize brain within skull', icon: 'נ—ן¸' },
]

export default function BrainTentoriumFalx() {
  return (
    <BrainCard
      title="׳”׳׳•׳”׳ ׳•׳”׳׳’׳"
      subtitle="Tentorium & Falx ג€” ׳§׳™׳₪׳•׳׳™ ׳”׳“׳•׳¨׳”."
      icon="ג›÷"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
