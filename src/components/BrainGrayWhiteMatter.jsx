import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Gray', desc: '׳׳₪׳•׳¨ ג€” neurons', role: 'neuronal cell bodies, dendrites, synapses', icon: 'נ§ ' },
  { name: 'White', desc: '׳׳‘׳ ג€” myelin', role: 'myelinated axons & fiber tracts', icon: 'נ₪' },
  { name: 'Ratio', desc: '׳™׳—׳¡ ג€” 1:3', role: 'gray: white matter ratio varies by region', icon: 'ג–ן¸' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” gray', role: 'cerebral cortex = gray matter sheet', icon: 'נ“„' },
  { name: 'Tracts', desc: '׳—׳‘׳™׳׳•׳× ג€” white', role: 'corpus callosum, internal capsule = white', icon: 'נ”—' },
]

export default function BrainGrayWhiteMatter() {
  return (
    <BrainCard
      title="׳—׳•׳׳¨׳” ׳׳₪׳•׳¨׳” ׳•׳׳‘׳ ׳”"
      subtitle="Gray & White Matter ג€” ׳©׳ ׳™ ׳¡׳•׳’׳™ ׳”׳¨׳§׳׳” ׳”׳׳¨׳›׳–׳™׳™׳."
      icon="ג–ן¸"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
