import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Inhibition', desc: 'stop ג€” ׳׳¢׳›׳‘ ׳×׳’׳•׳‘׳”', test: 'Stroop, Go/No-Go', deficit: 'ADHD, impulsivity', icon: 'נ›‘' },
  { name: 'Shifting', desc: 'switch ג€” ׳׳—׳׳™׳£ ׳׳©׳™׳׳”', test: 'Wisconsin Card Sorting', deficit: 'autism, rigidity', icon: 'נ”„' },
  { name: 'Updating', desc: 'refresh ג€” ׳׳¢׳“׳›׳ WM', test: 'N-back', deficit: 'aging, schizophrenia', icon: 'נ’¾' },
  { name: 'Planning', desc: 'sequence ג€” ׳×׳›׳ ׳•׳ ׳¦׳¢׳“׳™׳', test: 'Tower of London', deficit: 'frontal damage', icon: 'נ“‹' },
  { name: 'Dual-task', desc: 'divide ג€” ׳׳•׳׳˜׳™-׳˜׳¡׳§', test: 'dual-task paradigms', deficit: 'aging ג†“', icon: 'ג¡' },
]

export default function BrainCognitiveControl() {
  return (
    <BrainCard
      title="׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×"
      subtitle="Executive Functions ג€” ׳”׳׳ ׳”׳ ׳”׳׳•׳—׳™"
      icon="נ›ן¸"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
