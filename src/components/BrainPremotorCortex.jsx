import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Location', desc: '׳׳₪׳ ׳™ ׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™', area: 'Brodmann 6', icon: 'נ§ ' },
  { name: 'Planning', desc: '׳×׳›׳ ׳•׳ ׳×׳ ׳•׳¢׳”', function: '׳¡׳“׳¨ + ׳§oor׳“׳™׳ ׳¦׳™׳”', icon: 'נ“‹' },
  { name: 'Mirror', desc: 'mirror neurons', discovery: 'Rizzolatti 1996', icon: 'נ×' },
  { name: 'Learning', desc: '׳׳׳™׳“׳” ׳ observation', role: '׳—׳§׳™׳™׳”', icon: 'נ‘€' },
  { name: 'Speech', desc: '׳×׳›׳ ׳•׳ ׳“׳™׳‘׳•׳¨', area: 'Broca adjacency', icon: 'נ—£ן¸' },
]

export default function BrainPremotorCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳׳•׳˜׳•׳¨׳™"
      subtitle="׳×׳›׳ ׳•׳ ׳׳₪׳ ׳™ ׳‘׳™׳¦׳•׳¢"
      icon="נ§ "
      functions={ASPECTS}
      accent="teal"
    />
  )
}
