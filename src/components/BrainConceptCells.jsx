import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Halle Berry', desc: 'one cell ג€” many photos', test: 'drawing, text, name', icon: 'נ‘©' },
  { name: 'Luke Skywalker', desc: 'actor + character', test: 'different actors', icon: 'ג”ן¸' },
  { name: 'Sydney Opera', desc: 'landmark cell', test: 'many angles', icon: 'נ›ן¸' },
  { name: 'Family', desc: 'abstract ג€” specific', test: 'Jennifer Aniston', icon: 'נ‘¨ג€נ‘©ג€נ‘§ג€נ‘¦' },
  { name: 'Controversy', desc: 'sparse or distributed?', debate: 'single cell vs. population', icon: 'ג–ן¸' },
]

export default function BrainConceptCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳׳•׳©׳’"
      subtitle="׳×׳ ׳©׳׳›׳™׳¨ ׳׳× ׳”׳׳™׳©׳” ג€” ׳‘׳›׳ ׳–׳•׳•׳™׳×"
      icon="נ’¡"
      functions={CONCEPTS}
      accent="primary"
    />
  )
}
