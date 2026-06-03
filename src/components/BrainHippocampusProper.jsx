import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” consolidation', role: 'converts short-term to long-term memory', icon: 'נ§ ' },
  { name: 'Spatial', desc: '׳׳¨׳—׳‘׳™ ג€” navigation', role: 'cognitive map of environment', icon: 'נ§­' },
  { name: 'CA1', desc: 'CA1 ג€” region', role: 'vulnerable to ischemia & Alzheimer', icon: 'ג¡' },
  { name: 'CA3', desc: 'CA3 ג€” region', role: 'pattern completion & recall', icon: 'נ”' },
  { name: 'Theta', desc: '׳×׳˜׳ ג€” rhythm', role: 'theta oscillations during exploration', icon: 'ד€°ן¸' },
]

export default function BrainHippocampusProper() {
  return (
    <BrainCard
      title="׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡"
      subtitle="Hippocampus ג€” ׳׳¨׳›׳– ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳ ׳™׳•׳•׳˜."
      icon="נ"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
