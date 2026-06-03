import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: 'Synapse', desc: '׳©׳™׳ ׳•׳™ synaptic strength ג€” LTP', location: 'dendritic spines', icon: 'נ”—' },
  { name: 'Protein Synthesis', desc: 'CREB ג€” ׳™׳¦׳™׳¨׳× ׳—׳׳‘׳•׳ ׳™ ׳–׳™׳›׳¨׳•׳', location: 'nucleus ג†’ cytoplasm', icon: 'נ§¬' },
  { name: 'Structural', desc: 'spines grow/shrink ג€” ׳׳‘׳ ׳”', location: 'dendrites', icon: 'נ“' },
  { name: 'Network', desc: 'ensemble of neurons ג€” pattern', location: 'distributed', icon: 'נ•¸ן¸' },
  { name: 'Reconsolidation', desc: 'recall = unstable ג€” editable', location: 're-storage', icon: 'נ”„' },
]

export default function BrainEngramMemory() {
  return (
    <BrainCard
      title="׳”׳׳ ׳’׳¨׳"
      subtitle="׳”׳¡׳™׳׳ ׳”׳₪׳™׳–׳™ ׳©׳ ׳”׳–׳™׳›׳¨׳•׳"
      icon="ג¨"
      functions={ELEMENTS}
      accent="accent"
    />
  )
}
