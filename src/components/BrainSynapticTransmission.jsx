import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Synapse', desc: '׳׳¢׳‘׳¨ ׳¡׳™׳ ׳₪׳˜׳™', steps: 'AP ג†’ Caֲ²ג÷ ג†’ vesicle ג†’ NT', icon: 'ג¡' },
  { name: 'Vesicle', desc: '׳‘׳•׳¢׳™׳•׳×', content: 'NT ׳©׳ ׳•׳¨׳•׳×', icon: 'נ’' },
  { name: 'Calcium', desc: 'Caֲ²ג÷', role: '׳›׳ ׳™׳¡׳” ג†’ exocytosis', icon: 'נ”‹' },
  { name: 'Receptor', desc: '׳¨׳¦׳₪׳˜׳•׳¨', types: 'ionotropic, metabotropic', icon: 'נ¯' },
  { name: 'Clearance', desc: '׳¡׳™׳׳•׳§ NT', mechanisms: 'reuptake, enzymatic', icon: 'נ§¹' },
]

export default function BrainSynapticTransmission() {
  return (
    <BrainCard
      title="׳׳¢׳‘׳¨ ׳¡׳™׳ ׳₪׳˜׳™"
      subtitle="׳”׳×׳§׳©׳•׳¨׳× ׳‘׳™׳ ׳×׳׳™׳"
      icon="ג¡"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
