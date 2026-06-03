import BrainCard from './BrainCard'

const PHENOMENA = [
  { name: 'Up-Down', desc: 'bistability', mechanism: 'recurrent excitation', icon: 'נ“' },
  { name: 'Oscillations', desc: 'rhythmic activity', mechanism: 'E-I loops', icon: 'ד€°ן¸' },
  { name: 'Bursts', desc: 'high-frequency packets', mechanism: 'T-type Ca2+ channels', icon: 'ג¡' },
  { name: 'Propagating', desc: 'waves across cortex', example: 'sleep slow waves', icon: 'נ' },
  { name: 'Avalanches', desc: 'critical branching', size: 'power law ג€” criticality', icon: 'נ”ן¸' },
]

export default function BrainNeuralDynamics() {
  return (
    <BrainCard
      title="׳“׳™׳ ׳׳™׳§׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×"
      subtitle="׳“׳₪׳•׳¡׳™ ׳₪׳¢׳™׳׳•׳× ג€” ׳׳ ׳¨׳§ ׳§׳¦׳‘"
      icon="ג¡"
      functions={PHENOMENA}
      accent="coral"
    />
  )
}
