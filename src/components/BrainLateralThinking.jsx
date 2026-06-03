import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Reversal', desc: '׳”׳™׳₪׳•׳', role: 'flip assumptions', icon: 'נ”ƒ' },
  { name: 'Analogy', desc: '׳׳ ׳׳•׳’׳™׳”', role: 'cross-domain transfer', icon: 'נ”—' },
  { name: 'Provocation', desc: '׳”׳×׳’׳¨׳•׳×', role: 'deliberate absurdity', icon: 'ג¡' },
  { name: 'Random Entry', desc: '׳›׳ ׳™׳¡׳” ׳׳§׳¨׳׳™׳×', role: 'sparks ideas', icon: 'נ²' }
]

export default function BrainLateralThinking() {
  return (
    <BrainCard
      title="׳—׳©׳™׳‘׳” ׳¦׳“׳“׳™׳×"
      subtitle="׳₪׳×׳¨׳•׳ ׳•׳× ׳™׳¦׳™׳¨׳×׳™׳™׳."
      icon="נ“¦"
      functions={ITEMS}
      accent="secondary"
    />
  )
}
