import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Fear', desc: '׳₪׳—׳“ ג€” response', role: '"fight or flight" coordinator', icon: 'נ˜°' },
  { name: 'Aggression', desc: '׳×׳•׳§׳₪׳ ׳•׳× ג€” control', role: 'regulates aggressive behavior', icon: 'נ‰' },
  { name: 'Temperature', desc: '׳˜׳׳₪׳¨׳˜׳•׳¨׳” ג€” regulation', role: 'thermoregulation & shivering', icon: 'נ¡ן¸' },
  { name: 'Circadian', desc: '׳©׳¢׳•׳ ג€” feeding', role: 'links SCN to feeding behavior', icon: 'ג°' },
  { name: 'Stress', desc: '׳׳—׳¥ ג€” HPA', role: 'activates HPA axis during stress', icon: 'נ’¢' },
]

export default function BrainDorsomedialHypothalamus() {
  return (
    <BrainCard
      title="׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳”׳’׳‘׳™-׳׳“׳™׳׳׳™"
      subtitle="DMH ג€” ׳׳—׳¥, ׳×׳•׳§׳₪׳ ׳•׳× ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳”."
      icon="נ‰"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
