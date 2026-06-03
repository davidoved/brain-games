import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Foundation', desc: '׳§׳©׳‘ ׳•׳–׳™׳›׳¨׳•׳', role: 'attention span', icon: 'נ§±' },
  { name: 'Processing', desc: '׳׳”׳™׳¨׳•׳× ׳•׳’׳׳™׳©׳•׳×', role: 'task switching', icon: 'ג¡' },
  { name: 'Reasoning', desc: '׳׳•׳’׳™׳§׳” ׳•׳₪׳×׳¨׳•׳', role: 'deductive & inductive', icon: 'נ§©' },
  { name: 'Creativity', desc: '׳™׳¦׳™׳¨׳×׳™׳•׳×', role: 'divergent thinking', icon: 'ג¨' }
]

export default function BrainSkillTree() {
  return (
    <BrainCard
      title="׳¢׳¥ ׳׳™׳•׳׳ ׳•׳™׳•׳×"
      subtitle="׳₪׳×׳— ׳™׳›׳•׳׳•׳× ׳׳•׳—׳™׳•׳×."
      icon="נ³"
      functions={ITEMS}
      accent="coral"
    />
  )
}
