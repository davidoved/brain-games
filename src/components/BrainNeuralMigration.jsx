import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Radial', desc: 'along glia', layers: 'cortical lamination', icon: 'ג¬†ן¸' },
  { name: 'Tangential', desc: 'across layers', origin: 'ganglionic eminence', icon: 'ג¡ן¸' },
  { name: 'Chemotaxis', desc: 'gradient guidance', molecules: 'reelin, netrins', icon: 'נ§²' },
  { name: ' Disorders', desc: 'failed migration', result: 'lissencephaly, heterotopia', icon: 'ג ן¸' },
  { name: 'Glia', desc: 'radial glia scaffold', fate: 'astrocytes, ependymal', icon: 'נ•¸ן¸' },
]

export default function BrainNeuralMigration() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×"
      subtitle="׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳ ׳•׳¡׳¢׳™׳ ׳׳׳§׳•׳׳"
      icon="נ¶"
      functions={TYPES}
      accent="accent"
    />
  )
}
