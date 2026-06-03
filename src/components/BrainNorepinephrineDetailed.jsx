import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Arousal', desc: 'locus coeruleus', effect: 'wakefulness, alertness', icon: 'ג¡' },
  { name: 'Attention', desc: 'signal-to-noise', result: 'focus on relevant', icon: 'נ‘ן¸' },
  { name: 'Stress', desc: 'fight or flight', periphery: 'heart, adrenal', icon: 'נ”¥' },
  { name: 'Memory', desc: 'emotional enhancement', mechanism: '־²-adrenergic', icon: 'נ§ ' },
  { name: 'Depletion', desc: 'chronic stress', result: 'burnout, depression', icon: 'נ“‰' },
]

export default function BrainNorepinephrineDetailed() {
  return (
    <BrainCard
      title="׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳¢׳¨׳ ׳•׳×, ׳׳—׳¥, ׳×׳©׳•׳׳× ׳׳‘"
      icon="ג¡"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
