import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Self', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳ ׳¢׳¦׳׳™', scope: '׳—׳™׳™׳ ׳©׳׳׳™׳', icon: 'נ‘₪' },
  { name: 'Levels', desc: '3 ׳¨׳׳•׳×', types: '׳—׳™׳™׳, ׳¢׳©׳•׳¨׳™׳, ׳׳™׳¨׳•׳¢׳™׳', icon: 'נ”÷' },
  { name: 'Childhood', desc: '׳׳׳ ׳–׳™׳” ׳™׳׳“׳•׳×׳™׳×', cause: '׳׳ ׳ ׳™׳×׳ ׳׳’׳©׳× ׳׳₪׳ ׳™ 3-4', icon: 'נ§’' },
  { name: 'Reminiscence', desc: '׳¢׳§׳•׳׳× ׳–׳™׳›׳¨׳•׳', bump: '15-30 ג€” ׳©׳™׳', icon: 'נ“ˆ' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳', effect: 'overgeneral ג€” ׳›׳׳׳™ ׳׳“׳™', icon: 'ג ן¸' },
]

export default function BrainAutobiographicalMemory() {
  return (
    <BrainCard
      title="Autobiographical Memory"
      subtitle="׳¡׳™׳₪׳•׳¨ ׳”׳—׳™׳™׳ ׳©׳׳™"
      icon="נ‘₪"
      functions={ASPECTS}
      accent="success"
    />
  )
}
