import BrainCard from './BrainCard'

const MODES = [
  { name: '׳׳—׳¥ ׳¢׳ ׳™׳¨׳•׳§', desc: '׳׳—׳¥ ׳¨׳§ ׳›׳©׳™׳¨׳•׳§ ׳׳•׳₪׳™׳¢' },
  { name: '׳׳—׳¥ ׳¢׳ ׳׳“׳•׳', desc: '׳׳—׳¥ ׳¨׳§ ׳›׳©׳׳“׳•׳ ׳׳•׳₪׳™׳¢' },
  { name: '׳׳—׳¥ ׳¢׳ ׳›׳ ׳¦׳‘׳¢', desc: '׳׳—׳¥ ׳¢׳ ׳›׳ ׳¦׳‘׳¢ ׳©׳׳•׳₪׳™׳¢' },
]

export default function BrainReactionVariations() {
  return (
    <BrainCard
      title="׳•׳¨׳™׳׳¦׳™׳•׳× ׳×׳’׳•׳‘׳”"
      subtitle=""
      icon="נ¯"
      functions={MODES}
      accent="accent"
    />
  )
}
