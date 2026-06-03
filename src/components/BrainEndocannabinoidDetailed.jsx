import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Retrograde', desc: 'postsynaptic ג†’ presynaptic', function: 'feedback inhibition', icon: 'נ”„' },
  { name: 'CB1', desc: 'presynaptic receptor', effect: 'reduce neurotransmitter', icon: 'נ’' },
  { name: 'CB2', desc: 'immune cells', effect: 'anti-inflammatory', icon: 'נ›¡ן¸' },
  { name: 'AEA', desc: 'anandamide', source: 'on demand', icon: 'נ˜' },
  { name: '2-AG', desc: '2-arachidonoylglycerol', abundance: 'most common', icon: 'נ§¬' },
]

export default function BrainEndocannabinoidDetailed() {
  return (
    <BrainCard
      title="׳׳ ׳“׳•׳§׳ ׳‘׳™׳ ׳•׳׳™׳“׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳”׳§׳ ׳׳‘׳™׳¡ ׳”׳₪׳ ׳™׳׳™ ׳©׳׳ ׳•"
      icon="נ¿"
      functions={MECHANISMS}
      accent="success"
    />
  )
}
