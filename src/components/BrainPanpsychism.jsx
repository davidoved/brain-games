import BrainCard from './BrainCard'

const VERSIONS = [
  { name: 'Constitutive', desc: 'consciousness = physical', implication: 'panpsychism is true', icon: 'נ”—' },
  { name: 'Emergentist', desc: 'consciousness emerges from physical', implication: 'only complex systems', icon: 'נ' },
  { name: 'Cosmopsychism', desc: 'universe is conscious', implication: 'we are parts of it', icon: 'נ' },
  { name: 'Micropsychism', desc: 'electrons have experience', implication: 'combination problem', icon: 'ג›ן¸' },
  { name: 'Neutral Monism', desc: 'one substance ג€” not matter/mind', implication: 'Spinoza, Russell', icon: 'ג–ן¸' },
]

export default function BrainPanpsychism() {
  return (
    <BrainCard
      title="׳₪׳ ׳₪׳¡׳™׳›׳™׳–׳"
      subtitle="׳”׳׳ ׳”׳›׳ ׳׳•׳“׳¢?"
      icon="ג¨"
      functions={VERSIONS}
      accent="secondary"
    />
  )
}
