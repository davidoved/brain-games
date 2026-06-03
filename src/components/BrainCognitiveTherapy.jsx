import BrainCard from './BrainCard'

const TECHNIQUES = [
  { name: 'Attention', desc: 'sustained, selective', exercise: 'Stroop, visual search', icon: 'נ‘ן¸' },
  { name: 'Memory', desc: 'encoding, retrieval', strategy: 'mnemonics, spaced repetition', icon: 'נ§ ' },
  { name: 'Executive', desc: 'planning, inhibition', task: 'Tower of Hanoi, WCST', icon: 'נ“' },
  { name: 'Compensation', desc: 'external aids', example: 'calendar, phone alerts', icon: 'נ“±' },
  { name: 'Metacognition', desc: 'self-monitoring', result: 'awareness of deficits', icon: 'נ×' },
]

export default function BrainCognitiveTherapy() {
  return (
    <BrainCard
      title="׳˜׳™׳₪׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™"
      subtitle="׳©׳™׳§׳•׳ ׳—׳©׳™׳‘׳” ג€” ׳׳ ׳¨׳§ ׳’׳•׳£"
      icon="נ§ "
      functions={TECHNIQUES}
      accent="primary"
    />
  )
}
