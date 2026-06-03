import BrainCard from './BrainCard'

const LOOPS = [
  { name: 'Motor', desc: 'putamen ג€” movement', disorder: 'Parkinson ג€” hypokinetic', icon: 'נƒ' },
  { name: 'Oculomotor', desc: 'eye movements ג€” FEF', disorder: 'saccade deficits', icon: 'נ‘ן¸' },
  { name: 'Associative', desc: 'caudate ג€” cognition', disorder: 'OCD, Huntington', icon: 'נ§ ' },
  { name: 'Limbic', desc: 'NAcc ג€” reward, motivation', disorder: 'addiction, apathy', icon: 'נ˜' },
  { name: 'Direct/Indirect', desc: 'Go vs. No-Go pathways', disorder: 'dyskinesia, rigidity', icon: 'ג–ן¸' },
]

export default function BrainBasalGangliaDetailed() {
  return (
    <BrainCard
      title="׳’׳ ׳’׳׳™׳•׳ ׳™ ׳”׳‘׳¡׳™׳¡"
      subtitle="5 ׳׳•׳׳׳•׳× ג€” ׳×׳ ׳•׳¢׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©"
      icon="ג™ן¸"
      functions={LOOPS}
      accent="accent"
    />
  )
}
