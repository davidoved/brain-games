import BrainCard from './BrainCard'

const NODES = [
  { name: 'AI', desc: 'anterior insula ג€” interoception', role: 'awareness of body state', icon: 'נ«€' },
  { name: 'ACC', desc: 'anterior cingulate ג€” conflict', role: 'error detection, pain', icon: 'ג ן¸' },
  { name: 'Amygdala', desc: 'salience ג€” threat/reward', role: 'emotional significance', icon: 'נ˜°' },
  { name: 'VTA', desc: 'dopamine ג€” prediction', role: 'surprise, learning', icon: 'נ˜' },
  { name: 'Switch', desc: 'SN ג†’ CEN/DMN', role: 'toggle between networks', icon: 'נ”„' },
]

export default function BrainSalienceNetworkDetailed() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳¡׳׳™׳׳ ׳¡"
      subtitle="׳׳” ׳—׳©׳•׳‘? ג€” ׳׳–׳”׳” ׳•׳׳—׳׳™׳£"
      icon="נ””"
      functions={NODES}
      accent="teal"
    />
  )
}
