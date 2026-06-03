import BrainCard from './BrainCard'

const MODELS = [
  { name: 'Dual-process', fast: '׳׳¢׳¨׳›׳× 1 ג€” ׳׳™׳ ׳˜׳•׳׳™׳˜׳™׳‘׳™', slow: '׳׳¢׳¨׳›׳× 2 ג€” ׳׳ ׳׳™׳˜׳™', icon: 'ג–ן¸' },
  { name: 'Somatic marker', fast: '׳¨׳’׳© ׳׳ ׳—׳” ׳”׳—׳׳˜׳”', slow: '׳׳׳™׳’׳“׳׳” + insula', icon: 'נ’­' },
  { name: 'Expected utility', fast: '׳—׳™׳©׳•׳‘ ׳”׳¡׳×׳‘׳¨׳•׳×', slow: 'prefrontal cortex', icon: 'נ“' },
  { name: 'Prospect theory', fast: '׳₪׳—׳“ ׳׳׳•׳‘׳“׳ > ׳×׳©׳•׳§׳” ׳׳¨׳•׳•׳—', slow: 'Kahneman ג€” ׳׳ ׳¨׳¦׳™׳•׳ ׳׳™', icon: 'נ²' },
]

export default function BrainDecisionMakingModels() {
  return (
    <BrainCard
      title="׳׳•׳“׳׳™ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳‘׳•׳—׳¨?"
      icon="נ₪”"
      functions={MODELS}
      accent="warning"
    />
  )
}
