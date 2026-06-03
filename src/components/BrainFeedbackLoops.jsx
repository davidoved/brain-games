import BrainCard from './BrainCard'

const LOOPS = [
  { name: 'Positive', desc: 'amplify signal', risk: 'runaway, epilepsy', icon: 'נ“ˆ' },
  { name: 'Negative', desc: 'stabilize', result: 'homeostasis', icon: 'ג–ן¸' },
  { name: 'Recurrent', desc: 'sustain activity', example: 'working memory', icon: 'נ”„' },
  { name: 'Top-Down', desc: 'cognitive modulation', example: 'attention ג†’ V1', icon: 'נ§ ' },
  { name: 'Predictive', desc: 'minimize error', result: 'perception = inference', icon: 'נ”®' },
]

export default function BrainFeedbackLoops() {
  return (
    <BrainCard
      title="׳׳•׳׳׳•׳× ׳׳©׳•׳‘"
      subtitle="׳׳•׳— ׳׳ ׳¨׳§ feedforward ג€” ׳’׳ feedback"
      icon="נ”„"
      functions={LOOPS}
      accent="primary"
    />
  )
}
