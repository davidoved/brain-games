import BrainCard from './BrainCard'

const SIGNALS = [
  { name: 'Heartbeat', desc: 'heart rate ג€” interoceptive accuracy', brain: 'insula, anterior cingulate', role: 'emotional awareness', icon: 'ג₪ן¸' },
  { name: 'Breathing', desc: 'respiration ג€” conscious control', brain: 'insula, prefrontal', role: 'calm, mindfulness', icon: 'נ«' },
  { name: 'Hunger', desc: 'ghrelin ג€” empty stomach', brain: 'hypothalamus, insula', role: 'motivation to eat', icon: 'נ½ן¸' },
  { name: 'Pain', desc: 'nociception ג€” internal damage', brain: 'insula, anterior cingulate', role: 'protective signal', icon: 'נ©¹' },
  { name: 'Temperature', desc: 'thermoreception ג€” core temp', brain: 'insula, hypothalamus', role: 'homeostasis', icon: 'נ¡ן¸' },
]

export default function BrainInteroceptionSense() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”"
      subtitle="׳—׳™׳©׳” ׳₪׳ ׳™׳׳™׳× ג€” ׳’׳•׳£ ׳׳“׳‘׳¨ ׳׳׳•׳—"
      icon="נ«€"
      functions={SIGNALS}
      accent="warning"
    />
  )
}
