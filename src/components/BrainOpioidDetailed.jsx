import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Mu', desc: 'MOR ג€” main analgesic', reward: 'euphoria, addiction', icon: 'נ’' },
  { name: 'Kappa', desc: 'KOR ג€” dysphoria', effect: 'aversive, stress', icon: 'נ˜£' },
  { name: 'Delta', desc: 'DOR ג€” antidepressant', effect: 'mood, neuroprotection', icon: 'נ˜' },
  { name: 'Endorphins', desc: 'endogenous opioids', trigger: 'pain, exercise', icon: 'נƒ' },
  { name: 'Tolerance', desc: 'receptor downregulation', result: 'need more, withdrawal', icon: 'נ“‰' },
]

export default function BrainOpioidDetailed() {
  return (
    <BrainCard
      title="׳׳•׳₪׳™׳׳™׳“׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳›׳׳‘, ׳©׳›׳¨, ׳×׳׳•׳×"
      icon="נ’"
      functions={ASPECTS}
      accent="success"
    />
  )
}
