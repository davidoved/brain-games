import BrainCard from './BrainCard'

const TIMELINE = [
  { name: 'Prenatal', desc: 'oligodendrocytes appear', regions: 'spinal cord first', icon: 'נ₪°' },
  { name: 'Infancy', desc: 'rapid myelination', regions: 'motor, sensory', icon: 'נ‘¶' },
  { name: 'Childhood', desc: 'language areas', regions: 'Broca, Wernicke', icon: 'נ§’' },
  { name: 'Adolescence', desc: 'prefrontal ג€” last', regions: 'decision making', icon: 'נ§‘' },
  { name: 'Adult', desc: 'remyelination ג€” repair', regions: 'learning, plasticity', icon: 'נ‘₪' },
]

export default function BrainMyelinationDevelopment() {
  return (
    <BrainCard
      title="׳׳™׳׳׳™׳ ׳¦׳™׳” ג€” ׳”׳×׳₪׳×׳—׳•׳×"
      subtitle="׳׳×׳™ ׳›׳ ׳׳™׳–׳•׳¨ ׳׳§׳‘׳ ׳‘׳™׳“׳•׳“"
      icon="נ§¬"
      functions={TIMELINE}
      accent="success"
    />
  )
}
