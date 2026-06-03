import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Serotonin', desc: '׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” low', role: 'monoamine hypothesis ג€” reduced serotonin', icon: 'נ’' },
  { name: 'Hippocampus', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” shrinkage', role: 'reduced hippocampal volume in depression', icon: 'נ§ ' },
  { name: 'Prefrontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” hypoactive', role: 'dorsolateral PFC underactive', icon: 'נ“‰' },
  { name: 'Default', desc: 'DMN ג€” hyperactive', role: 'rumination linked to DMN overactivity', icon: 'נ”„' },
  { name: 'BDNF', desc: 'BDNF ג€” reduced', role: 'brain-derived neurotrophic factor decreased', icon: 'נ§×' },
]

export default function BrainDepression() {
  return (
    <BrainCard
      title="׳“׳™׳›׳׳•׳ ׳§׳׳™׳ ׳™"
      subtitle="Major Depression ג€” ׳¨׳©׳×׳•׳× ׳¨׳’׳© ׳•׳“׳•׳₪׳׳™׳."
      icon="נ§ן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
