import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Gas', desc: '׳’׳– ג€” neurotransmitter', role: 'gaseous neurotransmitter', icon: 'נ’¨' },
  { name: 'Vasodilation', desc: '׳”׳¨׳—׳‘׳× ׳›׳׳™ ׳“׳ ג€” cerebral', role: 'regulates cerebral blood flow', icon: 'נ©¸' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ג€” LTP', role: 'retrograde messenger in LTP', icon: 'נ”„' },
  { name: 'Immune', desc: '׳—׳™׳¡׳•׳ ג€” microglia', role: 'microglial activation & neuroinflammation', icon: 'נ›¡ן¸' },
  { name: 'NOS', desc: 'NOS ג€” enzyme', role: 'NOS synthesizes NO from arginine', icon: 'נ§×' },
]

export default function BrainNitricOxide() {
  return (
    <BrainCard
      title="׳—׳ ׳§׳ ׳—׳׳¦׳ ׳™"
      subtitle="Nitric Oxide ג€” ׳׳¡׳¨׳ ׳’׳–׳™ ׳‘׳׳•׳—."
      icon="נ’¨"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
