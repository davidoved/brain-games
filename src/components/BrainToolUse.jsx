import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Grasp', desc: '׳׳—׳™׳–׳” ג€” affordance', brain: 'ventral premotor', icon: 'ג' },
  { name: 'Use', desc: '׳₪׳¢׳•׳׳” ג€” goal-directed', brain: 'dorsal stream, parietal', icon: 'נ”§' },
  { name: 'Extend', desc: '׳›׳׳™׳ = ׳—׳׳§ ׳׳¡׳›׳׳”', brain: 'body schema expands', icon: 'ג¡ן¸' },
  { name: 'Expert', desc: '׳׳•׳˜׳•׳׳˜׳™ ג€” ׳׳ ׳׳•׳“׳¢', brain: 'basal ganglia', icon: 'ג¡' },
  { name: 'Innovation', desc: '׳›׳׳™׳ ׳—׳“׳©׳™׳ ג€” insight', brain: 'prefrontal, parietal', icon: 'נ’¡' },
]

export default function BrainToolUse() {
  return (
    <BrainCard
      title="׳©׳™׳׳•׳© ׳‘׳›׳׳™׳"
      subtitle="׳׳•׳— + ׳›׳׳™ = ׳”׳¨׳—׳‘׳× ׳”׳’׳•׳£"
      icon="נ› ן¸"
      functions={STAGES}
      accent="coral"
    />
  )
}
