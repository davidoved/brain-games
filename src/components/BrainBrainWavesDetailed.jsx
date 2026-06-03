import BrainCard from './BrainCard'

const WAVES = [
  { name: 'Delta', freq: '0.5-4 Hz', state: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”, ׳™׳׳“׳•׳×', function: '׳ ׳™׳§׳•׳™, ׳×׳™׳§׳•׳', icon: 'נ' },
  { name: 'Theta', freq: '4-8 Hz', state: 'REM, ׳׳“׳™׳˜׳¦׳™׳” ׳¢׳׳•׳§׳”', function: '׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳–׳™׳›׳¨׳•׳', icon: 'נ€' },
  { name: 'Alpha', freq: '8-12 Hz', state: '׳¨׳’׳™׳¢׳” ׳׳•׳“׳¢׳×, ׳¢׳™׳ ׳™׳™׳ ׳¡׳’׳•׳¨׳•׳×', function: '׳”׳₪׳—׳×׳× ׳—׳¨׳“׳”', icon: 'נ˜' },
  { name: 'Beta', freq: '12-30 Hz', state: '׳¢׳¨׳ ׳•׳×, ׳§׳©׳‘ ׳׳׳•׳§׳“', function: '׳‘׳¢׳™׳” ׳₪׳×׳•׳¨׳”, active', icon: 'ג¡' },
  { name: 'Gamma', freq: '30-100 Hz', state: 'insight, binding', function: 'consciousness, perception', icon: 'ג¨' },
]

export default function BrainBrainWavesDetailed() {
  return (
    <BrainCard
      title="׳’׳׳™׳ ׳׳•׳—׳™׳™׳"
      subtitle="5 ׳×׳“׳¨׳™׳ ׳¢׳™׳§׳¨׳™׳™׳"
      icon="ד€°ן¸"
      functions={WAVES}
      accent="primary"
    />
  )
}
