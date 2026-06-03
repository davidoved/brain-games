import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Original', desc: 'CS-US pairing ג€” amygdala', strength: 'strong, persistent', icon: 'נ˜°' },
  { name: 'Extinction', desc: 'CS without US', strength: 'new inhibitory learning', icon: 'נ›‘' },
  { name: '-vmPFC', desc: 'ventromedial prefrontal', role: 'inhibits amygdala', icon: 'נ§ ' },
  { name: 'Renewal', desc: 'context matters', result: 'fear returns in new context', icon: 'נ”„' },
  { name: 'Spontaneous', desc: 'recovery over time', result: 'fear returns without training', icon: 'ג±ן¸' },
]

export default function BrainFearExtinction() {
  return (
    <BrainCard
      title="׳”׳›׳—׳“׳× ׳₪׳—׳“"
      subtitle="Extinction ג€” ׳׳׳™׳“׳” ׳©׳ ׳©׳׳•׳"
      icon="נ›¡ן¸"
      functions={MECHANISMS}
      accent="coral"
    />
  )
}
