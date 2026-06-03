import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Development', desc: '׳”׳×׳₪׳×׳—׳•׳× ׳‘׳’׳™׳ ׳”׳”׳×׳‘׳’׳¨׳•׳×', period: '12-25 ׳©׳ ׳”', icon: 'נ§‘' },
  { name: 'Pruning', desc: '׳’׳™׳–׳•׳ ׳¡׳™׳ ׳₪׳˜׳™', result: 'synaptic density ׳™׳•׳¨׳“ ׳‘-50%', icon: 'ג‚ן¸' },
  { name: 'Myelination', desc: '׳׳™׳׳•׳׳™׳ ׳™׳–׳¦׳™׳”', effect: '׳׳”׳™׳¨׳•׳× ׳×׳§׳©׳•׳¨׳×', icon: 'ג¡' },
  { name: 'PFC', desc: 'PFC ׳׳×׳₪׳×׳— ׳׳—׳¨׳•׳', consequence: '׳‘׳§׳¨׳× ׳“׳—׳£ ׳׳ ׳‘׳©׳׳”', icon: 'נ§ ' },
  { name: 'Risk', desc: '׳”׳×׳ ׳”׳’׳•׳× ׳¡׳™׳›׳•׳ ׳™׳×', explanation: 'dopamine reward system', icon: 'ג ן¸' },
]

export default function BrainAdolescentBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳׳×׳‘׳’׳¨"
      subtitle="׳׳׳” ׳ ׳¢׳¨׳™׳ ׳¢׳•׳©׳™׳ ׳“׳‘׳¨׳™׳ ׳׳©׳•׳’׳¢׳™׳"
      icon="נ§‘"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
