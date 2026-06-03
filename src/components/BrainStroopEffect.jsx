import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Congruent', desc: 'word = color', result: 'fast, automatic', icon: 'ג…' },
  { name: 'Incongruent', desc: 'word ג‰  color', result: 'slow, effortful', icon: 'ג' },
  { name: 'Conflict', desc: 'two responses', resolution: 'anterior cingulate', icon: 'ג”ן¸' },
  { name: 'Practice', desc: 'repeated blocks', effect: 'reduced interference', icon: 'נ”„' },
  { name: 'Emotional', desc: 'taboo words', result: 'larger Stroop', icon: 'ג₪ן¸' },
]

export default function BrainStroopEffect() {
  return (
    <BrainCard
      title="׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪"
      subtitle="׳›׳©׳”׳׳™׳׳” ׳׳₪׳¨׳™׳¢׳” ׳׳¦׳‘׳¢"
      icon="נ¨"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
