import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Interval', desc: 'fire at specific time', context: 'delay task', icon: 'ג±ן¸' },
  { name: 'Sequence', desc: 'temporal order', example: 'ca1 ג€” time cells', icon: 'נ“‹' },
  { name: 'Ramp', desc: 'linear increase', function: 'time estimation', icon: 'נ“ˆ' },
  { name: 'STDP', desc: 'spike timing', result: 'sequence learning', icon: 'ג¡' },
  { name: 'Hippocampus', desc: 'episodic time', link: 'where + when = what', icon: 'נ§ ' },
]

export default function BrainTimeCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳–׳׳"
      subtitle="׳©׳¢׳•׳ ׳₪׳ ׳™׳׳™ ג€” ׳׳ ׳‘׳›׳׳™׳”"
      icon="ג±ן¸"
      functions={PROPERTIES}
      accent="primary"
    />
  )
}
