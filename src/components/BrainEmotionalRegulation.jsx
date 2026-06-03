import BrainCard from './BrainCard'

const STRATEGIES = [
  { name: 'Reappraisal', desc: '׳©׳™׳ ׳•׳™ ׳₪׳¨׳©׳ ׳•׳× ג€” "׳–׳” ׳׳ ׳׳™׳•׳"', brain: 'prefrontal cortex ג†’ ׳׳׳™׳’׳“׳׳”', effect: '׳׳₪׳—׳™׳× ׳¨׳’׳© ׳©׳׳™׳׳™', icon: 'נ”„' },
  { name: 'Suppression', desc: '׳“׳™׳›׳•׳™ ׳¨׳’׳© ג€” "׳׳ ׳×׳‘׳›׳”"', brain: 'prefrontal cortex', effect: '׳¢׳•׳׳” ׳׳—׳¥ ׳₪׳™׳–׳™, ׳׳ ׳™׳¢׳™׳', icon: 'נ«' },
  { name: 'Rumination', desc: '׳—׳©׳™׳‘׳” ׳—׳•׳–׳¨׳× ׳©׳׳™׳׳™׳×', brain: 'DMN ׳₪׳¢׳™׳ ׳™׳×׳¨', effect: '׳׳—׳׳™׳¨ ׳“׳™׳›׳׳•׳ ׳•׳—׳¨׳“׳”', icon: 'נ”' },
  { name: 'Mindfulness', desc: '׳§׳‘׳׳” ׳•׳×׳¦׳₪׳™׳× ׳׳׳ ׳©׳™׳₪׳•׳˜', brain: 'ACC, insula', effect: '׳׳₪׳—׳™׳× DMN, ׳׳’׳‘׳™׳¨ ׳¨׳’׳™׳¢׳”', icon: 'נ§˜' },
]

export default function BrainEmotionalRegulation() {
  return (
    <BrainCard
      title="׳•׳™׳¡׳•׳× ׳¨׳’׳©׳™"
      subtitle="׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳•׳׳•׳—"
      icon="נ›ן¸"
      functions={STRATEGIES}
      accent="primary"
    />
  )
}
