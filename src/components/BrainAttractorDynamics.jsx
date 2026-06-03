import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Fixed Point', desc: 'stable state ג€” decision', example: 'perceptual decision', icon: 'נ¯' },
  { name: 'Line', desc: 'continuous attractor', example: 'head direction, position', icon: 'נ“' },
  { name: 'Ring', desc: 'cyclic ג€” periodic', example: 'theta oscillation', icon: 'ג­•' },
  { name: 'Chaotic', desc: 'sensitive dependence', example: 'unpredictable but bounded', icon: 'נ€' },
  { name: 'Metastable', desc: 'transient states', example: 'cognitive flexibility', icon: 'ג¡' },
]

export default function BrainAttractorDynamics() {
  return (
    <BrainCard
      title="Attractor Dynamics"
      subtitle="׳“׳™׳ ׳׳™׳§׳” ׳׳•׳©׳›׳× ג€” ׳׳¦׳‘׳™׳ ׳™׳¦׳™׳‘׳™׳"
      icon="נ×ן¸"
      functions={TYPES}
      accent="teal"
    />
  )
}
