import BrainCard from './BrainCard'

const STATES = [
  { name: 'Arousal', modulator: 'NE ג€” locus coeruleus', effect: 'signal-to-noise ג†‘', icon: 'ג¡' },
  { name: 'Reward', modulator: 'DA ג€” VTA/SNc', effect: 'learning, motivation', icon: 'נ˜' },
  { name: 'Mood', modulator: '5-HT ג€” raphe', effect: 'affective state', icon: 'נ˜' },
  { name: 'Attention', modulator: 'ACh ג€” basal forebrain', effect: 'cortical gain', icon: 'נ‘ן¸' },
  { name: 'Orexin', modulator: 'hypothalamus', effect: 'wakefulness, hunger', icon: 'נ½ן¸' },
]

export default function BrainNeuromodulationState() {
  return (
    <BrainCard
      title="׳ ׳™׳•׳¨׳•׳׳•׳“׳•׳׳¦׳™׳” ׳•׳׳¦׳‘׳™׳"
      subtitle="׳›׳™׳׳™׳§׳׳™׳ ׳©׳׳¢׳¦׳‘׳™׳ ׳׳× ׳”׳׳•׳—"
      icon="נ’"
      functions={STATES}
      accent="secondary"
    />
  )
}
