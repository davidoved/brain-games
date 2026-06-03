import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Visual', desc: '׳•׳™׳–׳•׳׳׳™', role: 'ventral stream', icon: 'נ‘ן¸' },
  { name: 'Auditory', desc: '׳©׳׳™׳¢׳×׳™', role: 'temporal lobe', icon: 'נ‘‚' },
  { name: 'Statistical', desc: '׳¡׳˜׳˜׳™׳¡׳˜׳™', role: 'prediction & inference', icon: 'נ“' },
  { name: 'Social', desc: '׳—׳‘׳¨׳×׳™', role: 'theory of mind', icon: 'נ₪' }
]

export default function BrainPatternRecognition() {
  return (
    <BrainCard
      title="׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×"
      subtitle="׳—׳•׳§׳™׳•׳× ׳‘׳ ׳×׳•׳ ׳™׳."
      icon="נ”"
      functions={ITEMS}
      accent="teal"
    />
  )
}
