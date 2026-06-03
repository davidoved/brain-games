import BrainCard from './BrainCard'

const ACTIONS = [
  { name: '׳—׳™׳•׳', neuron: '׳×׳ ׳׳¨׳׳” ׳ ׳•׳¨׳”', effect: '׳׳—׳™׳™׳ ׳‘׳—׳–׳¨׳” ג€” ׳׳׳₪׳×׳™׳”', icon: 'נ˜' },
  { name: '׳›׳׳‘', neuron: '׳×׳ ׳׳¨׳׳” ׳ ׳•׳¨׳”', effect: '׳׳¨׳’׳™׳© ׳›׳׳‘ ׳¨׳’׳©׳™ ג€” ׳׳׳₪׳×׳™׳”', icon: 'נ˜¢' },
  { name: '׳›׳¢׳¡', neuron: '׳×׳ ׳׳¨׳׳” ׳ ׳•׳¨׳”', effect: '׳׳×׳—׳׳ ג€” ׳–׳™׳”׳•׳™ ׳׳™׳•׳', icon: 'נ˜ ' },
  { name: '׳×׳ ׳•׳¢׳”', neuron: '׳×׳ ׳׳¨׳׳” ׳ ׳•׳¨׳”', effect: '׳׳×׳›׳•׳ ׳ ׳׳—׳™׳§׳•׳™ ג€” ׳׳׳™׳“׳”', icon: 'נƒ' },
]

export default function BrainMirrorSystem() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳”׳׳¨׳׳”"
      subtitle="׳×׳׳™ ׳׳¨׳׳” ג€” ׳׳—׳§׳” ׳׳× ׳”׳¡׳‘׳™׳‘׳”"
      icon="נ×"
      functions={ACTIONS}
      accent="primary"
    />
  )
}
