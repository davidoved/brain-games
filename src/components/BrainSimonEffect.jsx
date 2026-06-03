import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Congruent', desc: 'stimulus side = response', result: 'fast', icon: 'ג…' },
  { name: 'Incongruent', desc: 'stimulus side ג‰  response', result: 'slow', icon: 'ג' },
  { name: 'Spatial', desc: 'location irrelevant', mechanism: 'automatic activation', icon: 'נ¯' },
  { name: 'Practice', desc: 'reduces effect', not: 'eliminates', icon: 'נ”„' },
  { name: 'Age', desc: 'older adults', finding: 'larger effect', icon: 'נ‘´' },
]

export default function BrainSimonEffect() {
  return (
    <BrainCard
      title="׳׳₪׳§׳˜ ׳¡׳™׳׳•׳"
      subtitle="׳›׳©׳”׳׳™׳§׳•׳ ׳׳₪׳¨׳™׳¢"
      icon="ג†”ן¸"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
