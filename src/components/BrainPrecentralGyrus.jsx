import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” primary', role: 'primary motor cortex ג€” Brodmann area 4', icon: 'נ‹ן¸' },
  { name: 'Homunculus', desc: '׳”׳•׳׳•׳ ׳§׳•׳׳•׳¡ ג€” map', role: 'motor homunculus represents body parts', icon: 'נ—÷ן¸' },
  { name: 'Pyramidal', desc: '׳₪׳™׳¨׳׳™׳“׳׳™ ג€” tract', role: 'origin of corticospinal tract', icon: 'נ”—' },
  { name: 'Face', desc: '׳₪׳ ׳™׳ ג€” lateral', role: 'face representation on lateral convexity', icon: 'נ˜' },
  { name: 'Leg', desc: '׳¨׳’׳ ג€” medial', role: 'leg/foot on medial surface (paracentral)', icon: 'נ¦µ' },
]

export default function BrainPrecentralGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳§׳“׳-׳׳¨׳›׳–׳™"
      subtitle="Precentral Gyrus ג€” ׳§׳׳™׳₪׳” ׳׳•׳˜׳•׳¨׳™׳× ׳¨׳׳©׳™׳×."
      icon="נ‹ן¸"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
