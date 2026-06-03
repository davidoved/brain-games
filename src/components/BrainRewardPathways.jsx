import BrainCard from './BrainCard'

const PATHWAYS = [
  { name: 'Mesolimbic', desc: 'VTA ג†’ NAcc ג€” pleasure', role: 'reward, motivation, addiction', icon: 'נ˜' },
  { name: 'Mesocortical', desc: 'VTA ג†’ PFC ג€” cognition', role: 'working memory, decision', icon: 'נ§ ' },
  { name: 'Nigrostriatal', desc: 'SNc ג†’ striatum ג€” motor', role: 'movement, Parkinson', icon: 'נƒ' },
  { name: 'Tuberoinfundibular', desc: 'hypothalamus ג†’ pituitary', role: 'prolactin inhibition', icon: 'נ¼' },
  { name: 'Prediction Error', desc: 'better than expected', role: 'learning, dopamine burst', icon: 'נ“ˆ' },
]

export default function BrainRewardPathways() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳׳™ ׳×׳’׳׳•׳"
      subtitle="4 ׳׳¡׳׳•׳׳™ ׳“׳•׳₪׳׳™׳ + Prediction Error"
      icon="נ"
      functions={PATHWAYS}
      accent="accent"
    />
  )
}
