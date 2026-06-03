import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Bilingual', desc: '׳©׳×׳™ ׳©׳₪׳•׳×', advantage: 'cognitive reserve', icon: 'נ—£ן¸' },
  { name: 'Inhibition', desc: '׳¢׳™׳›׳•׳‘ ׳©׳₪׳” ׳׳ ׳¨׳׳•׳•׳ ׳˜׳™׳×', mechanism: 'suppression', icon: 'נ›‘' },
  { name: 'Switching', desc: '׳׳¢׳‘׳¨ ׳‘׳™׳ ׳©׳₪׳•׳×', cost: 'switch cost', icon: 'נ”„' },
  { name: 'Aging', desc: '׳”׳–׳“׳§׳ ׳•׳×', finding: '׳“׳—׳™׳™׳× ׳“׳׳ ׳¦׳™׳” 4-5 ׳©׳ ׳™׳', icon: 'נ‘´' },
  { name: 'Executive', desc: '׳™׳×׳¨׳•׳ ׳‘׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳ ׳™׳”׳•׳׳™׳•׳×', tasks: 'Stroop, inhibition', icon: 'ג¡' },
]

export default function BrainBilingualBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳“׳•-׳׳©׳•׳ ׳™"
      subtitle="׳©׳×׳™ ׳©׳₪׳•׳× = ׳׳•׳— ׳—׳–׳§ ׳™׳•׳×׳¨"
      icon="נ—£ן¸"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
