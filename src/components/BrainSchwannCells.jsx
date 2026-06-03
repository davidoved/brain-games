import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Myelin', desc: '׳׳™׳׳׳™׳ ג€” ׳¦׳™׳₪׳•׳™ PNS', role: 'nodes of Ranvier ג€” saltatory', icon: 'נ§¬' },
  { name: 'Remyelination', desc: '׳”׳×׳—׳“׳©׳•׳× ג€” ׳ ׳–׳§ ׳׳•׳—׳™', role: 'Schwann dedifferentiate ג€” repair', icon: 'נ”„' },
  { name: 'Trophic', desc: '׳×׳׳™׳›׳” ג€” trophic factors', role: 'NGF, BDNF ׳׳ ׳•׳™׳¨׳•׳ ׳™׳', icon: 'נ±' },
  { name: 'Endoneurium', desc: '׳¦׳™׳ ׳•׳¨׳•׳× ג€” Basil lamina', role: '׳׳“׳¨׳™׳›׳™׳ axon regrowth', icon: 'נ›₪ן¸' },
  { name: 'Neurotropic', desc: '׳›׳™׳׳•׳˜׳§׳¡׳™׳¡ ג€” ׳—׳•׳׳¨׳™׳ ׳׳•׳©׳›׳™׳', role: '׳׳›׳•׳•׳ ׳™׳ ׳¦׳׳™׳—׳” ׳׳—׳“׳©', icon: 'נ§²' },
]

export default function BrainSchwannCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳©׳•׳•׳׳"
      subtitle="׳™׳•׳¦׳¨׳™ ׳”׳׳™׳׳׳™׳ ׳‘-PNS."
      icon="נ§«"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
