import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Smell', desc: '׳¨׳™׳— ג€” processing', role: 'first CNS station for olfaction', icon: 'נ‘ƒ' },
  { name: 'Glomeruli', desc: '׳’׳׳•׳׳¨׳•׳׳™ ג€” spheres', role: 'spherical synaptic processing units', icon: 'נ£' },
  { name: 'Mitral', desc: '׳׳™׳˜׳¨׳ ג€” cells', role: 'principal output neurons to cortex', icon: 'נ”÷' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” emotional', role: 'direct amygdala/hippocampus links', icon: 'נ§ ' },
  { name: 'Neurogenesis', desc: '׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” adult', role: 'continuous neuronal birth throughout life', icon: 'ג¨' },
]

export default function BrainOlfactoryBulb() {
  return (
    <BrainCard
      title="׳”׳©׳₪׳¢׳•׳ ׳”׳¨׳™׳—׳ ׳™"
      subtitle="Olfactory Bulb ג€” ׳”׳©׳¢׳¨ ׳”׳¨׳׳©׳•׳ ׳׳¢׳•׳׳ ׳”׳¨׳™׳—׳•׳×."
      icon="נ¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
