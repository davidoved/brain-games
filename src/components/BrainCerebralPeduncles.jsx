import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” pathway', role: 'corticospinal & corticobulbar fibers', icon: 'נ‹ן¸' },
  { name: 'Ventral', desc: '׳’׳—׳•׳ ׳™ ג€” midbrain', role: 'ventral surface of midbrain', icon: 'נ”½' },
  { name: 'Substantia', desc: 'nigra ג€” between', role: 'substantia nigra between peduncles', icon: 'ג«' },
  { name: 'Decussation', desc: '׳—׳¦׳™׳™׳” ג€” pyramids', role: 'most fibers cross at caudal end', icon: 'ג‚ן¸' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” contralateral', role: 'contralateral spastic paralysis', icon: 'ג ן¸' },
]

export default function BrainCerebralPeduncles() {
  return (
    <BrainCard
      title="׳¢׳§׳‘׳•׳× ׳”׳׳•׳— ׳”׳’׳“׳•׳׳™׳"
      subtitle="Cerebral Peduncles ג€” ׳”׳׳¡׳׳•׳ ׳”׳׳•׳˜׳•׳¨׳™ ׳”׳™׳•׳¨׳“."
      icon="נ¦µ"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
