import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Facts', desc: '׳¢׳•׳‘׳“׳•׳× ׳›׳׳׳™׳•׳×', role: 'not personal', icon: 'נ—÷ן¸' },
  { name: 'Concepts', desc: '׳׳•׳©׳’׳™׳', role: 'categorization', icon: 'נ§©' },
  { name: 'Temporal Lobe', desc: '׳׳•׳ ׳” ׳¨׳§׳×׳™׳×', role: 'semantic hub', icon: 'נ§ ' },
  { name: 'Categories', desc: '׳§׳˜׳’׳•׳¨׳™׳•׳×', role: 'speed access', icon: 'נ“‚' }
]

export default function BrainSemanticMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™"
      subtitle="׳¢׳•׳‘׳“׳•׳× ׳•׳׳•׳©׳’׳™׳."
      icon="נ“"
      functions={ITEMS}
      accent="accent"
    />
  )
}
