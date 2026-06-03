import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Acquisition', desc: '׳׳׳™׳“׳” ׳‘׳׳”׳׳ ׳”׳™׳•׳', hippocampus: 'active ג€” temporary', icon: 'נ“–' },
  { name: 'Consolidation', desc: 'NREM ג€” replay', mechanism: 'hippocampus ג†’ cortex', icon: 'נ”„' },
  { name: 'Integration', desc: 'REM ג€” connection', mechanism: 'associative, creative', icon: 'נ’­' },
  { name: 'Reconsolidation', desc: 'recall + sleep', mechanism: 'update existing memory', icon: 'נ“' },
  { name: 'Forgetting', desc: 'pruning ג€” ׳—׳™׳¡׳›׳•׳', mechanism: 'removes noise', icon: 'ג‚ן¸' },
]

export default function BrainSleepMemory() {
  return (
    <BrainCard
      title="׳©׳™׳ ׳” ׳•׳–׳™׳›׳¨׳•׳"
      subtitle="Active consolidation ג€” ׳׳•׳— ׳׳ ׳ ׳—"
      icon="נ˜´"
      functions={STAGES}
      accent="accent"
    />
  )
}
