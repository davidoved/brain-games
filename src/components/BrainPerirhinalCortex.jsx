import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” associative', role: 'object recognition & associative memory', icon: 'נ§ ' },
  { name: 'Familiarity', desc: '׳”׳™׳›׳¨׳•׳× ג€” sense', role: 'familiarity without recollection', icon: 'נ‘ן¸' },
  { name: 'Object', desc: '׳—׳₪׳¥ ג€” representation', role: 'complex object representations', icon: 'נ“¦' },
  { name: 'Alzheimer', desc: '׳׳׳¦׳”׳™׳™׳׳¨ ג€” early', role: 'among first cortical regions affected', icon: 'נ§¬' },
  { name: 'Rhinal', desc: '׳¨׳™׳ ׳׳™ ג€” sulcus', role: 'adjacent to hippocampus & entorhinal', icon: 'נ“' },
]

export default function BrainPerirhinalCortex() {
  return (
    <BrainCard
      title="׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳”-׳¨׳™׳ ׳׳™׳×"
      subtitle="Perirhinal Cortex ג€” ׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ׳•׳–׳™׳›׳¨׳•׳."
      icon="נ§©"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
