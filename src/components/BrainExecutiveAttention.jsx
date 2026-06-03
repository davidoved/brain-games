import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Conflict', desc: 'incompatible responses', example: 'Stroop, Flanker', icon: 'ג”ן¸' },
  { name: 'Inhibition', desc: 'suppress prepotent', mechanism: 'pre-SMA, rIFG', icon: 'נ›‘' },
  { name: 'Monitoring', desc: 'detect errors', signal: 'ERN (error negativity)', icon: 'נ‘ן¸' },
  { name: 'Regulation', desc: 'emotional control', circuit: 'amygdala-PFC', icon: 'ג₪ן¸' },
  { name: 'Development', desc: 'matures slowly', peak: 'mid-20s', icon: 'נ“ˆ' },
]

export default function BrainExecutiveAttention() {
  return (
    <BrainCard
      title="׳§׳©׳‘ ׳‘׳™׳¦׳•׳¢׳™"
      subtitle="Executive ג€” ׳׳₪׳×׳•׳¨ ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳"
      icon="נ§ "
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
