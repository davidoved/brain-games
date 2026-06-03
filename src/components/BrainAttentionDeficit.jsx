import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Inattentive', desc: 'distractible', features: 'careless, disorganized', icon: 'נ“‰' },
  { name: 'Hyperactive', desc: 'impulsive', features: 'fidgeting, interrupting', icon: 'ג¡' },
  { name: 'Combined', desc: 'both', prevalence: 'most common', icon: 'נ”¥' },
  { name: 'Neurobiology', desc: 'dopamine, frontostriatal', finding: 'smaller basal ganglia', icon: 'נ§ ' },
  { name: 'Treatment', desc: 'stimulants', mechanism: 'methylphenidate ג€” DA, NE', icon: 'נ’' },
]

export default function BrainAttentionDeficit() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳× ׳§׳©׳‘"
      subtitle="ADHD ג€” ׳™׳•׳×׳¨ ׳׳׳ ׳׳¨׳•׳›׳–"
      icon="נ§ "
      functions={TYPES}
      accent="secondary"
    />
  )
}
