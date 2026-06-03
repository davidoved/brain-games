import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Wave', desc: 'ERP ׳—׳™׳•׳‘׳™', latency: '250-500ms', icon: 'ג¡' },
  { name: 'Target', desc: '׳׳•׳₪׳¢׳ ׳¢׳ ׳™׳“׳™ ׳׳˜׳¨׳”', rare: '׳ ׳“׳™׳¨ + ׳׳©׳׳¢׳•׳×׳™', icon: 'נ¯' },
  { name: 'Amplitude', desc: '׳’׳•׳‘׳” ׳”׳’׳', meaning: '׳™׳•׳×׳¨ ׳’׳‘׳•׳” = ׳™׳•׳×׳¨ resources', icon: 'נ“' },
  { name: 'Aging', desc: '׳”׳–׳“׳§׳ ׳•׳×', effect: 'latency ׳׳™׳˜׳™ ׳™׳•׳×׳¨', icon: 'נ‘´' },
  { name: 'Schizophrenia', desc: 'P300 ׳׳•׳§׳˜׳', finding: 'amplitude ׳ ׳׳•׳', icon: 'ג ן¸' },
]

export default function BrainP300Wave() {
  return (
    <BrainCard
      title="P300"
      subtitle="׳”׳’׳ ׳©׳ ׳”׳”׳₪׳×׳¢׳”"
      icon="ג¡"
      functions={ASPECTS}
      accent="success"
    />
  )
}
