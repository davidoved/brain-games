import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Bonding', desc: 'mother-infant', mechanism: 'mammillary bodies', icon: 'נ‘¶' },
  { name: 'Trust', desc: 'social cognition', effect: 'reduce amygdala fear', icon: 'נ₪' },
  { name: 'Love', desc: 'pair bonding', animal: 'prairie vole', icon: 'ג₪ן¸' },
  { name: 'Birth', desc: 'uterine contraction', source: 'posterior pituitary', icon: 'נ¼' },
  { name: 'Autism', desc: 'oxytocin levels', trial: 'intranasal ג€” mixed', icon: 'נ§ ' },
]

export default function BrainOxytocinDetailed() {
  return (
    <BrainCard
      title="׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳”׳•׳¨׳׳•׳ ׳”׳׳”׳‘׳” ג€” ׳׳ ׳¨׳§ ׳¨׳•׳׳ ׳˜׳™׳§׳”"
      icon="ג₪ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
