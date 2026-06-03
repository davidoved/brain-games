import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: 'consolidation', mechanism: 'hippocampus-cortex', icon: 'נ§ ' },
  { name: 'Emotion', desc: 'amygdala active', function: 'process feelings', icon: 'ג₪ן¸' },
  { name: 'Creativity', desc: 'divergent thinking', link: 'problem solving', icon: 'נ’¡' },
  { name: 'Motor', desc: 'atonia', purpose: 'prevent acting out', icon: 'נƒ' },
  { name: 'Genital', desc: 'arousal', significance: 'not sexual = autonomic', icon: 'נ”¥' },
]

export default function BrainREMFunctions() {
  return (
    <BrainCard
      title="׳×׳₪׳§׳™׳“׳™ REM"
      subtitle="׳×׳ ׳•׳¢׳× ׳¢׳™׳ ׳™׳™׳ ׳׳”׳™׳¨׳” ג€” ׳׳” ׳§׳•׳¨׳”?"
      icon="נ‘ן¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
