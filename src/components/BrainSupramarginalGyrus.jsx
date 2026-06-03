import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Phonological', desc: '׳₪׳•׳ ׳•׳׳•׳’׳™ ג€” loop', role: 'phonological working memory', icon: 'נ”' },
  { name: 'Language', desc: '׳©׳₪׳” ג€” comprehension', role: 'Wernicke area component', icon: 'נ’¬' },
  { name: 'Empathy', desc: '׳׳׳₪׳×׳™׳” ג€” emotional', role: 'understanding others emotions', icon: 'נ’—' },
  { name: 'Apraxia', desc: '׳׳₪׳¨׳§׳¡׳™׳” ג€” ideomotor', role: 'lesion ג†’ ideomotor apraxia', icon: 'ג ן¸' },
  { name: 'Taste', desc: '׳˜׳¢׳ ג€” integration', role: 'integrates taste with language', icon: 'נ‘…' },
]

export default function BrainSupramarginalGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳׳¢׳-׳”׳©׳•׳׳™׳™׳"
      subtitle="Supramarginal Gyrus ג€” ׳©׳₪׳”, ׳׳׳₪׳×׳™׳” ׳•׳×׳™׳׳•׳."
      icon="נ“"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
