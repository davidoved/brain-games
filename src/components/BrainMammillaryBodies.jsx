import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” Papez circuit', role: 'fornix ג†’ mammillary ג†’ thalamus', icon: 'נ“' },
  { name: 'Korsakoff', desc: '׳§׳•׳¨׳¡׳§׳•׳£ ג€” thiamine', role: 'Wernicke ג†’ amnesia, confabulation', icon: 'נ÷' },
  { name: 'Spatial', desc: '׳׳§׳•׳ ג€” head direction', role: 'updates orientation signal', icon: 'נ§­' },
  { name: 'Smell', desc: '׳¨׳™׳— ג€” olfactory link', role: 'mammillary odor memory', icon: 'נ‘ƒ' },
  { name: 'Diencephalon', desc: '׳‘׳™׳-׳׳•׳— ג€” relay', role: 'hypothalamus-thalamus bridge', icon: 'נ”—' },
]

export default function BrainMammillaryBodies() {
  return (
    <BrainCard
      title="׳’׳•׳₪׳™׳₪׳™ ׳”׳—׳׳‘"
      subtitle="׳׳׳¡׳¨ ׳–׳™׳›׳¨׳•׳ ׳‘׳׳¢׳’׳ ׳₪׳׳₪׳–."
      icon="נ’"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
