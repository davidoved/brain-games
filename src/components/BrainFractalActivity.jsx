import BrainCard from './BrainCard'

const SCALES = [
  { name: 'Temporal', desc: '1/f noise ג€” brain oscillations', meaning: 'self-similarity over time', disorder: 'loss of fractality', icon: 'נ“ˆ' },
  { name: 'Spatial', desc: 'blood vessel, dendritic trees', meaning: 'efficient wiring', disorder: 'MS ג€” loss of structure', icon: 'נ³' },
  { name: 'Functional', desc: 'fMRI ג€” fluctuations', meaning: 'criticality ג€” balanced', disorder: 'epilepsy ג€” too ordered', icon: 'נ”„' },
  { name: 'Criticality', desc: 'brain at critical point', meaning: 'max information, stability', disorder: 'coma ג€” sub-critical', icon: 'ג–ן¸' },
  { name: 'Aging', desc: 'fractality decreases', meaning: 'less complexity', disorder: 'Alzheimer ג€” less fractal', icon: 'נ‘´' },
]

export default function BrainFractalActivity() {
  return (
    <BrainCard
      title="׳׳•׳— ׳₪׳¨׳§׳˜׳׳™"
      subtitle="׳×׳‘׳ ׳™׳•׳× ׳—׳•׳–׳¨׳•׳× ׳‘׳›׳ ׳§׳ ׳” ׳׳™׳“׳”"
      icon="נ€"
      functions={SCALES}
      accent="primary"
    />
  )
}
