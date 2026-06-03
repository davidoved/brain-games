import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Monitoring', desc: '׳ ׳™׳˜׳•׳¨', role: 'real-time awareness', icon: 'נ‘ן¸' },
  { name: 'Planning', desc: '׳×׳›׳ ׳•׳', role: 'strategy selection', icon: 'נ“‹' },
  { name: 'Evaluation', desc: '׳”׳¢׳¨׳›׳”', role: 'post-task assessment', icon: 'נ“' },
  { name: 'Calibration', desc: '׳›׳™׳•׳', role: 'accuracy of self-assessment', icon: 'ג–ן¸' }
]

export default function BrainMetacognition() {
  return (
    <BrainCard
      title="׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”"
      subtitle="׳—׳©׳™׳‘׳” ׳¢׳ ׳”׳—׳©׳™׳‘׳”."
      icon="נ₪”"
      functions={ITEMS}
      accent="teal"
    />
  )
}
