import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Wakefulness', desc: '׳¢׳¨׳ ׳•׳× ג€” arousal', role: 'promotes wakefulness & alertness', icon: 'ג˜€ן¸' },
  { name: 'Narcolepsy', desc: '׳ ׳¨׳§׳•׳׳₪׳¡׳™׳” ג€” loss', role: 'orexin neuron loss ג†’ narcolepsy', icon: 'נ˜´' },
  { name: 'Appetite', desc: '׳×׳™׳׳‘׳•׳ ג€” feeding', role: 'stimulates appetite & energy expenditure', icon: 'נ½ן¸' },
  { name: 'LH', desc: 'LH ג€” neurons', role: 'lateral hypothalamus orexin neurons', icon: 'נ§×' },
  { name: 'Reward', desc: '׳×׳’׳׳•׳ ג€” seeking', role: 'drives reward-seeking behavior', icon: 'נ’°' },
]

export default function BrainOrexin() {
  return (
    <BrainCard
      title="׳׳•׳¨׳§׳¡׳™׳"
      subtitle="Orexin/Hypocretin ג€” ׳”׳•׳¨׳׳•׳ ׳”׳¢׳¨׳ ׳•׳×."
      icon="ג˜€ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
