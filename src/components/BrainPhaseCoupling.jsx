import BrainCard from './BrainCard'

const MODES = [
  { name: 'Theta-Gamma', desc: 'slow frames fast', role: 'memory chunks', icon: 'נ“¦' },
  { name: 'Alpha-Gamma', desc: 'inhibition gates', role: 'attention windows', icon: 'נ×' },
  { name: 'Delta-Theta', desc: 'sleep hierarchy', role: 'NREM organization', icon: 'נ˜´' },
  { name: 'Beta-Gamma', desc: 'motor coordination', role: 'movement preparation', icon: 'נƒ' },
  { name: 'HFO', desc: 'high-frequency', role: 'epilepsy, memory replay', icon: 'ג¡' },
]

export default function BrainPhaseCoupling() {
  return (
    <BrainCard
      title="׳§׳™׳©׳•׳¨ ׳₪׳׳–׳•׳× Cross-Frequency"
      subtitle="׳×׳“׳¨ ׳׳™׳˜׳™ ׳׳׳¨׳’׳ ׳×׳“׳¨ ׳׳”׳™׳¨"
      icon="נ”—"
      functions={MODES}
      accent="success"
    />
  )
}
