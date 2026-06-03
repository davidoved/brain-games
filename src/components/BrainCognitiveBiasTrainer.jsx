import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Confirmation', desc: '׳”׳˜׳™׳™׳× ׳׳™׳©׳•׳¨', role: 'ignore contradictions', icon: 'ג…' },
  { name: 'Anchoring', desc: '׳”׳˜׳™׳™׳× ׳¢׳•׳’׳', role: 'first number biases', icon: 'ג“' },
  { name: 'Availability', desc: '׳–׳׳™׳ ׳•׳×', role: 'recent seems likely', icon: 'ג¡' },
  { name: 'Dunning-Kruger', desc: '׳‘׳¢׳¨׳•׳× ׳‘׳˜׳•׳—׳”', role: 'low skill high confidence', icon: 'נ“‰' }
]

export default function BrainCognitiveBiasTrainer() {
  return (
    <BrainCard
      title="׳׳׳׳ ׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×"
      subtitle="׳׳–׳”׳•׳× ׳•׳׳×׳§׳ ׳”׳˜׳™׳•׳×."
      icon="נ¯"
      functions={ITEMS}
      accent="accent"
    />
  )
}
