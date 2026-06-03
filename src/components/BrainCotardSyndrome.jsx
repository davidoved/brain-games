import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dead', desc: '׳׳× ג€” delusion', role: 'believes they are dead or do not exist', icon: 'נ’€' },
  { name: 'Negation', desc: '׳”׳›׳—׳©׳” ג€” nihilistic', role: 'nihilistic delusions about body or world', icon: 'נ«' },
  { name: 'Parietal', desc: '׳₪׳¨׳™׳׳˜׳׳™ ג€” lesions', role: 'associated with parietal lobe dysfunction', icon: 'נ§ ' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ג€” severe', role: 'often co-occurs with severe depression', icon: 'נ§ן¸' },
  { name: 'Rare', desc: '׳ ׳“׳™׳¨ ג€” walking corpse', role: 'walking corpse syndrome', icon: 'נ’' },
]

export default function BrainCotardSyndrome() {
  return (
    <BrainCard
      title="׳×׳¡׳׳•׳ ׳× ׳§׳•׳˜׳׳¨"
      subtitle="Cotard Syndrome ג€” ׳׳׳•׳ ׳” ׳©׳”׳׳“׳ ׳׳×."
      icon="נ’€"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
