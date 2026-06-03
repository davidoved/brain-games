import BrainCard from './BrainCard'

const STRATEGIES = [
  { name: 'Spaced Repetition', desc: '׳¨׳•׳•׳—׳™׳ ג€” ׳׳ ׳‘׳‘׳× ׳׳—׳×', evidence: 'Ebbinghaus ג€” forgetting curve', icon: 'ג±ן¸' },
  { name: 'Active Recall', desc: '׳׳©׳׳•׳ ג€” ׳׳ ׳׳§׳¨׳•׳ ׳©׳•׳‘', evidence: 'retrieval practice > rereading', icon: 'נ¯' },
  { name: 'Interleaving', desc: '׳׳¢׳¨׳‘׳‘ ׳ ׳•׳©׳׳™׳', evidence: 'better discrimination', icon: 'נ”„' },
  { name: 'Elaboration', desc: '׳׳”׳¡׳‘׳™׳¨ ג€” ׳׳—׳‘׳¨ ׳׳™׳“׳¢', evidence: 'deeper processing', icon: 'נ”—' },
  { name: 'Sleep', desc: '׳׳™׳©׳•׳ ׳׳—׳¨׳™ ׳׳׳™׳“׳”', evidence: 'consolidation ג€” replay', icon: 'נ˜´' },
]

export default function BrainLearningStrategies() {
  return (
    <BrainCard
      title="׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”"
      subtitle="׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ג€” ׳׳ ׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳”"
      icon="נ“"
      functions={STRATEGIES}
      accent="secondary"
    />
  )
}
