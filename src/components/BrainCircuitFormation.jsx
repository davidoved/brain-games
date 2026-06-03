import BrainCard from './BrainCard'

const PRINCIPLES = [
  { name: 'Exuberance', desc: 'overproduction', example: '2x adult synapses', icon: 'נ“ˆ' },
  { name: 'Selection', desc: 'activity-dependent', result: 'stabilize useful', icon: 'ג…' },
  { name: 'Competition', desc: 'limited targets', outcome: 'winner-take-all', icon: 'נ†' },
  { name: 'Critical', desc: 'period windows', example: 'language, vision', icon: 'ג°' },
  { name: 'Plasticity', desc: 'adult rewiring', limit: 'slower, harder', icon: 'נ”„' },
]

export default function BrainCircuitFormation() {
  return (
    <BrainCard
      title="׳”׳™׳•׳•׳¦׳¨׳•׳× ׳׳¢׳’׳׳™׳"
      subtitle="׳׳¢׳’׳׳™׳ ׳׳•׳©׳׳׳™׳ ׳׳¢׳•׳“׳₪׳™׳"
      icon="נ—ן¸"
      functions={PRINCIPLES}
      accent="success"
    />
  )
}
