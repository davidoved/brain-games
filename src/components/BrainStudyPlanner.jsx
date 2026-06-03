import BrainCard from './BrainCard'

const TEMPLATES = [
  { name: 'Pomodoro ׳§׳׳׳¡׳™', focus: 25, break: 5 },
  { name: '׳¨׳™׳›׳•׳– ׳¢׳׳•׳§', focus: 50, break: 10 },
  { name: '׳׳™׳׳•׳“ ׳§׳', focus: 15, break: 5 },
]

export default function BrainStudyPlanner() {
  return (
    <BrainCard
      title="נ“ ׳׳×׳›׳ ׳ ׳׳™׳׳•׳“׳™׳"
      subtitle=""
      icon="נ§ "
      functions={TEMPLATES}
      accent="warning"
    />
  )
}
