import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Active Recall', desc: '׳©׳׳™׳₪׳” ׳₪׳¢׳™׳׳”', role: 'strengthens traces', icon: 'נ§ ' },
  { name: 'Flashcards', desc: '׳›׳¨׳˜׳™׳¡׳™׳•׳×', role: 'spaced repetition', icon: 'נ—‚ן¸' },
  { name: 'Self-Testing', desc: '׳‘׳—׳™׳ ׳” ׳¢׳¦׳׳™׳×', role: 'deeper encoding', icon: 'נ“' },
  { name: 'Elaboration', desc: '׳”׳¨׳—׳‘׳”', role: 'connect to knowledge', icon: 'נ’¬' }
]

export default function BrainRetrievalPractice() {
  return (
    <BrainCard
      title="׳×׳¨׳’׳•׳ ׳©׳׳™׳₪׳”"
      subtitle="׳”׳“׳¨׳ ׳”׳˜׳•׳‘׳” ׳‘׳™׳•׳×׳¨ ׳׳׳׳•׳“."
      icon="נ”„"
      functions={ITEMS}
      accent="primary"
    />
  )
}
