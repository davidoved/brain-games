import BrainCard from './BrainCard'

const DISORDERS = [
  { name: 'Insomnia', desc: 'difficulty falling/staying', prevalence: '10-30%', icon: 'נ˜«' },
  { name: 'Apnea', desc: 'breathing stops', consequence: 'oxygen drop, arousal', icon: 'נ˜´' },
  { name: 'Narcolepsy', desc: 'daytime sleepiness', cause: 'orexin loss', icon: 'ג¡' },
  { name: 'RLS', desc: 'restless legs', sensation: 'urge to move', icon: 'נ¦µ' },
  { name: 'Parasomnia', desc: 'abnormal behavior', examples: 'sleepwalking, night terrors', icon: 'נ‘»' },
]

export default function BrainSleepDisorders() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”"
      subtitle="׳›׳©׳”׳©׳™׳ ׳” ׳ ׳©׳‘׳¨׳×"
      icon="נ˜´"
      functions={DISORDERS}
      accent="accent"
    />
  )
}
