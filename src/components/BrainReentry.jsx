import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: 'recursive parallel signaling', analogy: 'reverb between maps', icon: 'נ”„' },
  { name: 'Binding', desc: 'feature integration', result: 'color + shape = object', icon: 'נ”—' },
  { name: 'Consciousness', desc: 'reentrant core', theory: 'Edelman ג€” dynamic core', icon: 'ג¨' },
  { name: 'Timing', desc: 'ms precision required', constraint: 'conduction delays matter', icon: 'ג±ן¸' },
  { name: 'Breakdown', desc: 'split-brain ג€” no reentry', result: 'two consciousnesses', icon: 'נ’”' },
]

export default function BrainReentry() {
  return (
    <BrainCard
      title="Reentry ג€” ׳”׳›׳ ׳™׳¡׳” ׳׳—׳“׳©"
      subtitle="׳׳•׳׳׳•׳× ׳׳©׳•׳‘ ׳׳§׳‘׳™׳׳•׳× ג€” ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳”"
      icon="נ”„"
      functions={ASPECTS}
      accent="success"
    />
  )
}
