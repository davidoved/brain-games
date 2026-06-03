import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Time', desc: '׳׳¡׳¢ ׳‘׳–׳׳ ׳׳ ׳˜׳׳™', ability: '׳¢׳‘׳¨ ג†ג†’ ׳¢׳×׳™׳“', icon: 'ג³' },
  { name: 'Tulving', desc: 'Endel Tulving', concept: 'chronesthesia', icon: 'נ”¬' },
  { name: 'Self', desc: '׳–׳”׳•׳× ׳׳׳•׳¨׳ ׳–׳׳', continuity: '׳׳ ׳™ ׳–׳”׳”', icon: 'נ‘₪' },
  { name: 'Animals', desc: '׳‘׳¢׳׳™ ׳—׳™׳™׳?', debate: '׳¨׳§ ׳‘׳ ׳™ ׳׳“׳?', icon: 'נµ' },
  { name: 'Brain', desc: '׳׳¢׳¨׳›׳× ׳׳™׳‘׳”', regions: 'hippocampus + PFC', icon: 'נ§ ' },
]

export default function BrainMentalTimeTravel() {
  return (
    <BrainCard
      title="׳׳¡׳¢ ׳‘׳–׳׳ ׳׳ ׳˜׳׳™"
      subtitle="׳׳ ׳“׳•׳“ ׳‘׳–׳׳ ג€” ׳‘׳¨׳׳©"
      icon="ג³"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
