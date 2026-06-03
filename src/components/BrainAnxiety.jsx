import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Amygdala', desc: '׳׳׳™׳’׳“׳׳” ג€” hyperactive', role: 'overactive fear detection & response', icon: 'נ’—' },
  { name: 'GABA', desc: 'GABA ג€” low', role: 'reduced inhibitory neurotransmission', icon: 'נ›‘' },
  { name: 'Insula', desc: '׳׳™׳ ׳¡׳•׳׳” ג€” interoception', role: 'heightened body awareness & anxiety', icon: 'נ«€' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” control', role: 'prefrontal cortex fails to regulate amygdala', icon: 'נ§ ' },
  { name: 'Locus', desc: '׳׳•׳§׳•׳¡ ג€” coeruleus', role: 'norepinephrine overdrive from LC', icon: 'ג¡' },
]

export default function BrainAnxiety() {
  return (
    <BrainCard
      title="׳—׳¨׳“׳” ׳§׳׳™׳ ׳™׳×"
      subtitle="Anxiety Disorders ג€” ׳׳׳™׳’׳“׳׳” ׳•GABA."
      icon="נ˜°"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
