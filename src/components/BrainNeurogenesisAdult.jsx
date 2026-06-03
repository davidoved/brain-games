import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Proliferation', desc: '׳×׳׳™ ׳’׳–׳¢ ׳׳×׳—׳׳§׳™׳ ג€” 700 ׳‘׳™׳•׳', where: 'subgranular zone (SGZ)', icon: 'נ”„' },
  { name: 'Migration', desc: '׳ ׳¢׳™׳ ׳-dentate gyrus', where: 'radial glia guides', icon: 'נ¶' },
  { name: 'Differentiation', desc: '׳”׳•׳₪׳›׳™׳ ׳-neurons ׳׳‘׳•׳’׳¨׳™׳', where: 'growth factors', icon: 'נ±' },
  { name: 'Maturation', desc: '׳׳¡׳×׳’׳׳™׳ ׳׳¨׳©׳× ׳”׳§׳™׳™׳׳×', where: 'synaptic integration', icon: 'נ”—' },
  { name: 'Survival', desc: '50% ׳׳×׳™׳ ג€” ׳¨׳§ ׳”׳—׳–׳§׳™׳ ׳©׳•׳¨׳“׳™׳', where: 'activity-dependent', icon: 'נ’×' },
]

export default function BrainNeurogenesisAdult() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡ ׳‘׳‘׳•׳’׳¨׳™׳"
      subtitle="׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳ ׳’׳ ׳׳—׳¨׳™ 20"
      icon="נ±"
      functions={STAGES}
      accent="teal"
    />
  )
}
