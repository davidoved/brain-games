import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'System 1', desc: '׳׳”׳™׳¨׳” ׳•׳׳™׳ ׳˜׳•׳׳™׳˜׳™׳‘׳™׳×', role: 'prone to bias', icon: 'ג¡' },
  { name: 'System 2', desc: '׳׳™׳˜׳™׳× ׳•׳׳•׳’׳™׳×', role: 'accurate but effortful', icon: 'נ₪”' },
  { name: 'Loss Aversion', desc: '׳“׳—׳™׳™׳× ׳”׳₪׳¡׳“', role: 'losses 2x stronger', icon: 'נ“‰' },
  { name: 'Framing', desc: '׳׳¡׳’׳•׳¨', role: 'presentation matters', icon: 'נ–¼ן¸' }
]

export default function BrainDecisionTrainer() {
  return (
    <BrainCard
      title="׳׳׳׳ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×"
      subtitle="׳©׳₪׳¨ ׳׳× ׳”׳‘׳—׳™׳¨׳” ׳©׳׳."
      icon="נ§­"
      functions={ITEMS}
      accent="accent"
    />
  )
}
