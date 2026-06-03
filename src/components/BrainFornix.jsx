import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” hippocampal output', role: 'principal output tract of hippocampus', icon: 'נ§ ' },
  { name: 'Circuit', desc: '׳׳¢׳’׳ ג€” Papez circuit', role: 'connects hippocampus ג†’ mammillary bodies', icon: 'נ”—' },
  { name: 'Spatial', desc: '׳׳¨׳—׳‘׳™ ג€” navigation', role: 'transfers spatial memory to cortex', icon: 'נ§­' },
  { name: 'Damage', desc: '׳₪׳’׳™׳¢׳” ג€” amnesia', role: 'bilateral lesion ג†’ anterograde amnesia', icon: 'ג ן¸' },
  { name: 'Structure', desc: '׳׳‘׳ ׳” ג€” C-shaped bundle', role: 'white matter arch beneath corpus callosum', icon: 'נ“' },
]

export default function BrainFornix() {
  return (
    <BrainCard
      title="׳”׳₪׳•׳¨׳ ׳™׳§׳¡"
      subtitle="Fornix ג€” ׳¡׳™׳‘׳™ ׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳¨׳›׳–׳™׳™׳ ׳©׳ ׳”׳׳•׳—."
      icon="ג›“ן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
