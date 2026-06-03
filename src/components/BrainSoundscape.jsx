import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Binaural', desc: '׳§׳¦׳‘׳™׳ ׳‘׳™׳ ׳׳•׳¨׳׳™׳™׳', role: 'brain entrainment', icon: 'נ§' },
  { name: 'Nature', desc: '׳˜׳‘׳¢', role: 'attention recovery', icon: 'נ¿' },
  { name: 'Pink Noise', desc: '׳¨׳¢׳© ׳•׳¨׳•׳“', role: 'memory consolidation', icon: 'נ¸' },
  { name: 'Silence', desc: '׳“׳׳׳”', role: 'neurogenesis', icon: 'נ₪«' }
]

export default function BrainSoundscape() {
  return (
    <BrainCard
      title="׳ ׳•׳£ ׳§׳•׳׳™"
      subtitle="׳¦׳׳™׳׳™׳ ׳©׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳”׳׳•׳—."
      icon="נµ"
      functions={ITEMS}
      accent="coral"
    />
  )
}
