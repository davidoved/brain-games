import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Obstructive', desc: 'airway collapse', cause: 'tissue, obesity', icon: 'נ˜´' },
  { name: 'Central', desc: 'no breathing effort', cause: 'brainstem failure', icon: 'נ§ ' },
  { name: 'Mixed', desc: 'both', complexity: 'harder to treat', icon: 'ג ן¸' },
  { name: 'Consequences', desc: 'daytime sleepiness', risk: 'hypertension, stroke', icon: 'נ’”' },
  { name: 'CPAP', desc: 'continuous pressure', effectiveness: 'gold standard', icon: 'נ’¨' },
]

export default function BrainSleepApnea() {
  return (
    <BrainCard
      title="׳“׳•׳ ׳ ׳©׳™׳׳” ׳‘׳©׳™׳ ׳”"
      subtitle="׳›׳©׳”׳ ׳©׳™׳׳” ׳ ׳¢׳¦׳¨׳× ג€” ׳”׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳’׳¢׳×"
      icon="נ’¨"
      functions={TYPES}
      accent="secondary"
    />
  )
}
