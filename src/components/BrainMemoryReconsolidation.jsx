import BrainCard from './BrainCard'

const STEPS = [
  { name: 'Recall', desc: '׳”׳–׳™׳›׳¨׳•׳ ׳ ׳©׳׳£ ג€” unstable', window: 'reconsolidation window opens', icon: 'נ“–' },
  { name: 'Update', desc: 'new information incorporated', window: 'protein synthesis required', icon: 'נ“' },
  { name: 'Restabilize', desc: 'memory saved ג€” modified', window: 'hours', icon: 'נ’¾' },
  { name: 'Extinction', desc: 'fear memory ג€” without US', result: 'new inhibitory memory', icon: 'נ›‘' },
  { name: 'Therapy', desc: 'PTSD ג€” propranolol', result: 'blocks reconsolidation', icon: 'נ’' },
]

export default function BrainMemoryReconsolidation() {
  return (
    <BrainCard
      title="׳¨׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”"
      subtitle="׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳©׳×׳ ׳™׳ ׳‘׳›׳ recall"
      icon="נ”„"
      functions={STEPS}
      accent="secondary"
    />
  )
}
