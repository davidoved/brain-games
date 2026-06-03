import BrainCard from './BrainCard'

const SPECIES = [
  { name: '׳“׳’׳™׳', cortex: '0%', feature: 'brainstem + cerebellum ׳‘׳׳‘׳“', leap: '׳×׳ ׳•׳¢׳” ׳‘׳׳™׳', icon: 'נ' },
  { name: '׳–׳•׳—׳׳™׳', cortex: '10%', feature: 'basal ganglia, paleocortex', leap: '׳™׳¦׳™׳‘׳”, ׳×׳—׳•׳©׳”', icon: 'נ¦' },
  { name: '׳¢׳•׳₪׳•׳×', cortex: '20%', feature: 'striatum ׳׳₪׳•׳×׳— ג€” ׳׳׳™׳“׳”', leap: '׳›׳׳™ ׳ ׳©׳§, ׳§׳™׳ ׳™׳', icon: 'נ¦' },
  { name: '׳™׳•׳ ׳§׳™׳ ׳§׳˜׳ ׳™׳', cortex: '40%', feature: 'neocortex ׳׳×׳—׳™׳', leap: '׳—׳‘׳¨׳”, ׳×׳§׳©׳•׳¨׳×', icon: 'נ€' },
  { name: '׳₪׳¨׳™׳׳˜׳™׳', cortex: '65%', feature: 'neocortex ׳’׳“׳•׳', leap: '׳›׳׳™׳, ׳—׳‘׳¨׳” ׳׳•׳¨׳›׳‘׳×', icon: 'נ’' },
  { name: '׳‘׳ ׳™ ׳׳“׳', cortex: '80%', feature: 'prefrontal cortex ׳¢׳ ׳§', leap: '׳©׳₪׳”, ׳×׳¨׳‘׳•׳×, ׳˜׳›׳ ׳•׳׳•׳’׳™׳”', icon: 'נ§‘' },
]

export default function BrainEvolutionBrain() {
  return (
    <BrainCard
      title="׳׳‘׳•׳׳•׳¦׳™׳™׳× ׳”׳׳•׳—"
      subtitle="׳׳“׳’׳™׳ ׳׳׳“׳ ג€” ׳’׳™׳“׳•׳ ׳”׳§׳׳™׳₪׳”"
      icon="נ§¬"
      functions={SPECIES}
      accent="teal"
    />
  )
}
