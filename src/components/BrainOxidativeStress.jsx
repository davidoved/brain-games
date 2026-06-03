import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: 'ROS', desc: 'reactive oxygen species', source: 'mitochondria ג€” metabolism', icon: 'ג¡' },
  { name: 'Antioxidants', desc: 'SOD, catalase, glutathione', source: 'defense ג€” neutralize', icon: 'נ›¡ן¸' },
  { name: 'Mitochondria', desc: 'powerhouse ג€” aging', source: 'mtDNA damage', icon: 'נ”‹' },
  { name: 'Lipid Peroxidation', desc: 'membrane damage', source: 'polyunsaturated fats', icon: 'נ’¥' },
  { name: 'Protection', desc: 'exercise, diet, sleep', source: 'boost antioxidant', icon: 'נ’×' },
]

export default function BrainOxidativeStress() {
  return (
    <BrainCard
      title="׳¡׳˜׳¨׳¡ ׳—׳׳¦׳•׳ ׳™"
      subtitle="׳—׳׳¦׳ ׳—׳•׳₪׳©׳™ ג€” ׳׳•׳™׳‘ ׳”׳׳•׳—"
      icon="ג˜¢ן¸"
      functions={ELEMENTS}
      accent="warning"
    />
  )
}
