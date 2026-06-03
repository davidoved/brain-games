import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Tectum', desc: '׳×ײ¶׳§ײ°׳˜׳•ײ¼׳ ג€” roof', role: 'superior & inferior colliculi', icon: 'נ›ן¸' },
  { name: 'Tegmentum', desc: '׳˜ײ¶׳’ײ°׳ײ¶׳ ײ°׳˜׳•ײ¼׳ ג€” floor', role: 'red nucleus, periaqueductal gray, reticular formation', icon: 'נ—ן¸' },
  { name: 'Cerebral', desc: '׳¦׳¨׳‘׳¨׳ ג€” peduncles', role: 'cerebral peduncles = ventral midbrain', icon: 'נ¦µ' },
  { name: 'Reflex', desc: '׳¨׳₪׳׳§׳¡ ג€” orienting', role: 'tectum mediates visual & auditory orienting', icon: 'נ‘ן¸' },
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” output', role: 'tegmentum contains major motor pathways', icon: 'נ‹ן¸' },
]

export default function BrainTectumTegmentum() {
  return (
    <BrainCard
      title="׳×׳§׳˜׳•׳ ׳•׳˜׳’׳׳ ׳˜׳•׳"
      subtitle="Tectum & Tegmentum ג€” ׳”׳’׳’ ׳•׳”׳¨׳¦׳₪׳” ׳©׳ ׳”׳׳¡׳×׳."
      icon="נ›ן¸"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
