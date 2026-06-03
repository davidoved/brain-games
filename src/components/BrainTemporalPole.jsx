import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Semantic', desc: '׳¡׳׳ ׳˜׳™ ג€” memory', role: 'hub for semantic memory & concepts', icon: 'נ“' },
  { name: 'Social', desc: '׳—׳‘׳¨׳×׳™ ג€” emotional', role: 'social & emotional processing', icon: 'נ‘¥' },
  { name: 'Language', desc: '׳©׳₪׳” ג€” anterior', role: 'anterior language comprehension', icon: 'נ’¬' },
  { name: 'Self', desc: '׳¢׳¦׳׳™ ג€” representation', role: 'autobiographical self-representation', icon: 'נ×' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” anterior', role: 'most anterior part of temporal lobe', icon: 'נ“' },
]

export default function BrainTemporalPole() {
  return (
    <BrainCard
      title="׳”׳§׳¦׳” ׳”׳˜׳׳₪׳•׳¨׳׳™"
      subtitle="Temporal Pole ג€” ׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™ ׳•׳¢׳¦׳׳™."
      icon="נ“"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
