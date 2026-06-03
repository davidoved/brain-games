import BrainCard from './BrainCard'

const STATES = [
  { name: 'Surveillance', desc: '׳¡׳™׳•׳¨ ג€” extensions ׳“׳™׳ ׳׳™׳•׳×', function: '׳׳•׳•׳“׳“׳™׳ ׳¡׳‘׳™׳‘׳”, ׳¡׳•׳₪׳’׳™׳ debris', icon: 'נ‘ן¸' },
  { name: 'Activation', desc: '׳”׳×׳¢׳•׳¨׳¨׳•׳× ג€” ׳׳¢׳’׳ ׳“׳׳§׳×', function: '׳₪׳•׳׳˜׳™׳ cytokines, ROS', icon: 'ג¡' },
  { name: 'Phagocytosis', desc: '׳׳›׳™׳׳” ג€” ׳¡׳•׳₪׳’׳™׳ ׳×׳׳™׳ ׳׳×׳™׳', function: 'synaptic pruning, ׳ ׳™׳§׳•׳™', icon: 'נ½ן¸' },
  { name: 'Synaptic Pruning', desc: '׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳¡׳•׳× ג€” ׳™׳׳“׳•׳×', function: '׳™׳×׳¨ = autism, ׳—׳•׳¡׳¨ = schizophrenia', icon: 'ג‚ן¸' },
  { name: 'Aging', desc: '׳₪׳¨׳™׳׳•׳₪׳׳¡׳™׳” ג€” senescence', function: '׳“׳׳§׳× ׳›׳¨׳•׳ ׳™׳× ג€” cognitive decline', icon: 'נ‘´' },
]

export default function BrainMicroglia() {
  return (
    <BrainCard
      title="׳׳™׳§׳¨׳•׳’׳׳™׳”"
      subtitle="׳×׳׳™ ׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳©׳ ׳”׳׳•׳—"
      icon="נ›¡ן¸"
      functions={STATES}
      accent="coral"
    />
  )
}
