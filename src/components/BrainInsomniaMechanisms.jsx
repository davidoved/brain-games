import BrainCard from './BrainCard'

const FACTORS = [
  { name: 'Hyperarousal', desc: 'cognitive + physiological', result: 'racing mind', icon: 'ג¡' },
  { name: 'Conditioning', desc: 'bed = wakefulness', mechanism: 'classical conditioning', icon: 'נ›ן¸' },
  { name: 'Clock', desc: 'irregular schedule', effect: 'circadian disruption', icon: 'ג°' },
  { name: 'Stress', desc: 'cortisol elevation', time: 'evening peak', icon: 'נ”¥' },
  { name: 'CBT-I', desc: 'cognitive behavioral', components: 'stimulus control, sleep restriction', icon: 'נ§ ' },
]

export default function BrainInsomniaMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳׳™׳ ׳¡׳•׳׳ ׳™׳”"
      subtitle="׳׳׳” ׳§׳©׳” ׳׳”׳™׳¨׳“׳?"
      icon="נ˜«"
      functions={FACTORS}
      accent="success"
    />
  )
}
