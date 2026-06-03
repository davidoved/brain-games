import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Vesicle', desc: '׳‘׳•׳¢׳™׳× ׳¡׳™׳ ׳₪׳˜׳™׳×', size: '~40nm diameter', icon: 'נ’' },
  { name: 'Docking', desc: '׳¢׳™׳’׳•׳', proteins: 'SNARE complex', icon: 'ג“' },
  { name: 'Priming', desc: '׳”׳›׳ ׳”', state: 'ready for Caֲ²ג÷ trigger', icon: 'ג…' },
  { name: 'Fusion', desc: '׳׳™׳–׳•׳’', mechanism: 'Caֲ²ג÷ ג†’ SNARE ג†’ membrane fusion', icon: 'נ’¥' },
  { name: 'Recycling', desc: '׳׳—׳–׳•׳¨', pathways: 'clathrin-mediated, kiss-and-run', icon: 'נ”„' },
]

export default function BrainSynapticVesicle() {
  return (
    <BrainCard
      title="׳‘׳•׳¢׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳•׳×"
      subtitle="׳©׳—׳¨׳•׳¨ NT ׳‘׳‘׳•׳¢׳™׳•׳×"
      icon="נ’"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
