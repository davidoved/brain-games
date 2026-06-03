import BrainCard from './BrainCard'

const HUBS = [
  { name: 'mPFC', desc: 'medial prefrontal ג€” self', function: 'autobiography, mentalizing', icon: 'נ§ ' },
  { name: 'PCC', desc: 'posterior cingulate ג€” hub', function: 'integration, metabolism', icon: 'נ”€' },
  { name: 'Angular Gyrus', desc: 'language, semantics', function: 'concept retrieval', icon: 'נ—£ן¸' },
  { name: 'Hippocampus', desc: 'memory ג€” replay', function: 'consolidation, imagination', icon: 'נ—÷ן¸' },
  { name: 'Decoupling', desc: 'task-positive anti-correlated', function: 'focus = DMN off', icon: 'ג¡' },
]

export default function BrainDefaultModeDetailed() {
  return (
    <BrainCard
      title="DMN ג€” ׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳"
      subtitle="׳”׳׳•׳— ׳›׳©׳”׳•׳ ׳׳ ׳¢׳•׳©׳” ׳›׳׳•׳"
      icon="נ"
      functions={HUBS}
      accent="success"
    />
  )
}
