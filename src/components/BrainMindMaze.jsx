import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Spatial', desc: '׳׳¨׳—׳‘׳™', role: 'mental rotation', icon: 'נ—÷ן¸' },
  { name: 'Working Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', role: 'hold path in mind', icon: 'נ§ ' },
  { name: 'Planning', desc: '׳×׳›׳ ׳•׳', role: 'avoid dead ends', icon: 'נ“' },
  { name: 'Error Detection', desc: '׳–׳™׳”׳•׳™ ׳©׳’׳™׳׳”', role: 'backtrack', icon: 'ג' }
]

export default function BrainMindMaze() {
  return (
    <BrainCard
      title="׳׳‘׳•׳ ׳”׳׳—׳©׳‘׳”"
      subtitle="׳₪׳×׳•׳¨ ׳׳‘׳•׳›׳™׳ ׳׳ ׳˜׳׳™׳™׳."
      icon="נ€"
      functions={ITEMS}
      accent="success"
    />
  )
}
