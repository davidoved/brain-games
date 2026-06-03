import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Plate', desc: '׳׳•׳— ׳§׳•׳¨׳˜׳™׳§׳׳™', meaning: '׳׳–׳•׳¨ ׳”׳¢׳×׳™׳“ ׳©׳ ׳”׳§׳•׳¨׳˜׳§׳¡', icon: 'נ§ ' },
  { name: 'Layers', desc: '6 ׳©׳›׳‘׳•׳×', order: 'inside-out ג€” ׳₪׳ ׳™׳׳” ג†’ ׳—׳•׳¥', icon: 'נ”÷' },
  { name: 'Subplate', desc: '׳×׳×-׳׳•׳—', role: 'temporary ג€” synapses ׳׳§׳“׳™׳', icon: 'נ“‹' },
  { name: 'Critical', desc: '׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×', window: '׳×׳׳•׳™ ׳©׳›׳‘׳”', icon: 'ג°' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳×', ability: '׳—׳–׳§׳” ׳׳׳•׳“ ׳‘׳™׳׳“׳•׳×', icon: 'נ”„' },
]

export default function BrainCorticalPlate() {
  return (
    <BrainCard
      title="׳׳•׳— ׳§׳•׳¨׳˜׳™׳§׳׳™"
      subtitle="׳”׳§׳•׳¨׳˜׳§׳¡ ׳׳×׳—׳™׳ ׳›׳׳"
      icon="נ§ "
      functions={ASPECTS}
      accent="warning"
    />
  )
}
