import BrainCard from './BrainCard'

const STEPS = [
  { name: 'Activity', desc: 'neurons fire ג€” glutamate release', signal: 'action potentials', icon: 'ג¡' },
  { name: 'Astrocytes', desc: 'detect ג€” calcium waves', signal: 'gliotransmitters', icon: 'ג­' },
  { name: 'Arterioles', desc: 'dilate ג€” blood flow ג†‘', signal: 'NO, prostaglandins', icon: 'נ”´' },
  { name: 'BOLD', desc: 'oxygenated blood ג†‘', signal: 'MRI signal', icon: 'נ§²' },
  { name: 'Drain', desc: 'deoxygenated removed', signal: 'venous outflow', icon: 'נ©¸' },
]

export default function BrainNeurovascularCoupling() {
  return (
    <BrainCard
      title="׳§׳™׳©׳•׳¨ ׳ ׳•׳™׳¨׳•-׳•׳•׳¡׳§׳•׳׳¨׳™"
      subtitle="Neurovascular Coupling ג€” ׳׳•׳— ג†’ ׳“׳"
      icon="נ©¸"
      functions={STEPS}
      accent="teal"
    />
  )
}
