import BrainCard from './BrainCard'

const CUES = [
  { name: 'Attractants', desc: 'growth toward', example: 'netrin ג€” commissure', icon: 'נ§²' },
  { name: 'Repellents', desc: 'growth away', example: 'slit, semaphorin', icon: 'נ«' },
  { name: 'Contact', desc: 'surface cues', example: 'L1-CAM, ephrins', icon: 'נ‘†' },
  { name: 'Gradient', desc: 'concentration', mechanism: 'growth cone sensing', icon: 'נ“' },
  { name: 'Target', desc: 'synapse matching', result: 'specific connections', icon: 'נ¯' },
]

export default function BrainAxonGuidance() {
  return (
    <BrainCard
      title="׳”׳›׳•׳•׳ ׳× ׳׳§׳¡׳•׳ ׳™׳"
      subtitle="׳׳¦׳™׳׳× ׳”׳“׳¨׳ ג€” ׳׳•׳׳§׳•׳׳¨׳™׳×"
      icon="נ§­"
      functions={CUES}
      accent="coral"
    />
  )
}
