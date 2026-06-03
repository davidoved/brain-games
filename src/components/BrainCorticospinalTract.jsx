import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” voluntary', role: 'pyramidal tract for skilled movement', icon: 'נ‹ן¸' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” origin', role: 'originates in primary motor cortex', icon: 'נ§ ' },
  { name: 'Decussation', desc: '׳—׳¦׳™׳™׳” ג€” pyramid', role: '90% cross at medullary pyramids', icon: 'ג‚ן¸' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” UMN', role: 'damage ג†’ spastic paralysis', icon: 'ג ן¸' },
  { name: 'Babinski', desc: '׳‘׳‘׳™׳ ׳¡׳§׳™ ג€” sign', role: 'positive Babinski = UMN lesion', icon: 'נ‘£' },
]

export default function BrainCorticospinalTract() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳§׳•׳¨׳˜׳™׳§׳•-׳¡׳₪׳™׳ ׳׳™"
      subtitle="Corticospinal Tract ג€” ׳”׳׳¡׳׳•׳ ׳”׳׳•׳˜׳•׳¨׳™ ׳”׳¨׳׳©׳™."
      icon="ג†•ן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
