import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Definition', desc: '׳¢׳׳•׳× ׳©׳ ׳©׳§׳¢׳”', role: 'irrelevant to future', icon: 'נ“–' },
  { name: 'Loss Aversion', desc: '׳׳ ׳׳•׳•׳×׳¨', role: 'pain of waste', icon: 'נ“‰' },
  { name: 'Escalation', desc: '׳”׳¡׳׳׳”', role: 'despite failure', icon: 'נ“ˆ' },
  { name: 'Solution', desc: 'ignore sunk costs', role: 'future-only thinking', icon: 'ג…' }
]

export default function BrainSunkCostFallacy() {
  return (
    <BrainCard
      title="׳”׳˜׳¢׳™׳™׳× ׳¢׳׳•׳× ׳©׳§׳•׳¢׳”"
      subtitle="׳׳”׳׳©׳™׳ ׳‘׳’׳׳ ׳”׳©׳§׳¢׳”."
      icon="ג“"
      functions={ITEMS}
      accent="secondary"
    />
  )
}
