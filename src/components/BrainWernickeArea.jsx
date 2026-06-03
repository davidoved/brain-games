import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Comprehension', desc: '׳”׳‘׳ ׳× ׳©׳₪׳” ג€” auditory', role: 'superior temporal ג€” left', icon: 'נ‘‚' },
  { name: 'Wernicke Aphasia', desc: '׳׳₪׳–׳™׳” ג€” fluent gibberish', role: 'paraphasia ג€” neologisms', icon: 'נ€' },
  { name: 'Semantic', desc: '׳׳©׳׳¢׳•׳× ג€” concept store', role: 'word ג†’ meaning mapping', icon: 'נ“–' },
  { name: 'Arcuate', desc: '׳—׳™׳‘׳•׳¨ ג€” fasciculus', role: 'Wernicke ג†’ Broca ג€” loop', icon: 'נ”—' },
  { name: 'Reading', desc: '׳§׳¨׳™׳׳” ג€” written lang', role: 'visual word form area link', icon: 'נ“„' },
]

export default function BrainWernickeArea() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨ ׳•׳¨׳ ׳™׳§׳”"
      subtitle="׳”׳‘׳ ׳× ׳©׳₪׳” ג€” ׳§׳•׳׳™׳× ׳•׳›׳×׳•׳‘׳”."
      icon="נ§ "
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
