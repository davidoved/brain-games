import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Learning', desc: '׳׳׳™׳“׳” ג€” stimulus-response', role: 'habit formation ג€” automatic', icon: 'נ“' },
  { name: 'Cognitive', desc: '׳§׳•׳’׳ ׳™׳¦׳™׳” ג€” executive', role: 'goal-directed behavior ג€” planning', icon: 'נ¯' },
  { name: 'Huntington', desc: '׳”׳ ׳˜׳™׳ ׳’׳˜׳•׳ ג€” atrophy', role: 'degeneration ג†’ chorea, dementia', icon: 'נ’ƒ' },
  { name: 'OCD', desc: 'OCD ג€” loops stuck', role: 'overactive caudate ג€” checking', icon: 'נ”„' },
  { name: 'Reward', desc: '׳×׳’׳׳•׳ ג€” anticipation', role: 'DA input ג€” motivation signal', icon: 'נ’°' },
]

export default function BrainCaudateNucleus() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳”׳–׳ ׳‘"
      subtitle="׳׳׳™׳“׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳×׳’׳׳•׳ ג€” ׳׳•׳׳׳•׳× ׳׳•׳—׳™׳•׳×."
      icon="נ“"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
