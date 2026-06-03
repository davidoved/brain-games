import BrainCard from './BrainCard'

const SYMPTOMS = [
  { name: 'Physical', desc: 'headache, dizziness', trigger: 'exertion', icon: 'נ₪•' },
  { name: 'Cognitive', desc: 'fog, memory', trigger: 'mental effort', icon: 'נ§ ' },
  { name: 'Emotional', desc: 'irritability, anxiety', trigger: 'stress', icon: 'נ˜₪' },
  { name: 'Sleep', desc: 'insomnia, fatigue', effect: 'worse recovery', icon: 'נ˜´' },
  { name: 'Return', desc: 'stepwise protocol', stages: 'rest ג†’ light ג†’ full', icon: 'נ“‹' },
]

export default function BrainConcussionEffects() {
  return (
    <BrainCard
      title="׳”׳©׳₪׳¢׳•׳× ׳׳›׳”"
      subtitle="Concussion ג€” ׳׳ ׳¨׳§ ׳¡׳₪׳•׳¨׳˜"
      icon="נ’¥"
      functions={SYMPTOMS}
      accent="warning"
    />
  )
}
