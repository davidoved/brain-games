import BrainCard from './BrainCard'

const NETWORKS = [
  { name: 'Dorsal', desc: 'top-down ג€” voluntary', areas: 'IPS, FEF', function: 'goal-directed attention', icon: 'נ¯' },
  { name: 'Ventral', desc: 'bottom-up ג€” stimulus', areas: 'TPJ, VFC', function: 'capture by salience', icon: 'נ””' },
  { name: 'Disengagement', desc: 'ventral interrupts dorsal', result: 'distraction', icon: 'ג¡' },
  { name: 'Reorienting', desc: 'ventral ג†’ dorsal handoff', result: 'shift to new target', icon: 'נ”„' },
  { name: 'Balancing', desc: 'competition between networks', optimal: 'neither dominates', icon: 'ג–ן¸' },
]

export default function BrainDorsalVentralAttention() {
  return (
    <BrainCard
      title="׳¨׳©׳×׳•׳× ׳§׳©׳‘ ג€” Dorsal/Ventral"
      subtitle="׳׳›׳•׳•׳ ׳׳׳׳¢׳׳” vs. ׳ ׳×׳₪׳¡ ׳׳׳׳˜׳”"
      icon="נ‘ן¸"
      functions={NETWORKS}
      accent="coral"
    />
  )
}
