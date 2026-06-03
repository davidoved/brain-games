import BrainCard from './BrainCard'

const PHASES = [
  { name: '׳”׳›׳ ׳”', brain: 'DMN + ׳§׳©׳‘', what: '׳׳™׳¡׳•׳£ ׳™׳“׳¢ ׳•׳¨׳§׳¢', icon: 'נ“' },
  { name: 'Incubation', brain: 'DMN ׳₪׳¢׳™׳', what: '׳—׳©׳™׳‘׳” ׳׳ ׳׳•׳“׳¢׳× ׳‘׳¨׳§׳¢', icon: 'נ™' },
  { name: ' illumination', brain: 'temporal lobe + ACC', what: '׳¨׳’׳¢ ׳”׳׳”׳” ג€” ׳—׳™׳‘׳•׳¨ ׳₪׳×׳׳•׳׳™', icon: 'נ’¡' },
  { name: '׳׳™׳׳•׳×', brain: 'prefrontal cortex', what: '׳‘׳“׳™׳§׳” ׳׳•׳’׳™׳× ׳©׳ ׳”׳¨׳¢׳™׳•׳', icon: 'ג…' },
]

export default function BrainCreativityNeuroscience() {
  return (
    <BrainCard
      title="׳™׳¦׳™׳¨׳×׳™׳•׳× ׳‘׳׳•׳—"
      subtitle="׳׳¨׳‘׳¢׳× ׳”׳©׳׳‘׳™׳ ׳©׳ Wallas"
      icon="נ’¡"
      functions={PHASES}
      accent="warning"
    />
  )
}
