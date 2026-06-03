import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Huntingtin', desc: '׳”׳ ׳˜׳™׳ ׳’׳˜׳™׳ ג€” gene', role: 'CAG repeat expansion in HTT gene', icon: 'נ§¬' },
  { name: 'Striatum', desc: '׳¡׳˜׳¨׳™׳׳˜׳•׳ ג€” atrophy', role: 'severe caudate & putamen degeneration', icon: 'ג«' },
  { name: 'Chorea', desc: '׳›׳•׳¨׳™׳׳” ג€” dance', role: 'involuntary dance-like movements', icon: 'נ’ƒ' },
  { name: 'Cognitive', desc: '׳§׳•׳’׳ ׳™׳¦׳™׳” ג€” decline', role: 'executive dysfunction & dementia', icon: 'נ§ ' },
  { name: 'Inheritance', desc: '׳•׳¨׳™׳©׳” ג€” autosomal', role: 'autosomal dominant ג€” 50% risk per child', icon: 'נ“' },
]

export default function BrainHuntington() {
  return (
    <BrainCard
      title="׳׳—׳׳× ׳”׳ ׳˜׳™׳ ׳’׳˜׳•׳"
      subtitle="Huntington ג€” ׳›׳•׳¨׳™׳׳”, ׳“׳׳ ׳¦׳™׳”, ׳’׳ ׳˜׳™׳§׳”."
      icon="נ’ƒ"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
