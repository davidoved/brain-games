import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Conflict', desc: 'Stroop ג€” ׳¦׳‘׳¢ vs. ׳׳™׳׳”', signal: 'N2 ג€” 200ms', area: 'anterior cingulate', icon: 'ג¡' },
  { name: 'Error', desc: ' mistake ג€” "׳׳•׳₪׳¡"', signal: 'ERN ג€” 100ms', area: 'anterior cingulate', icon: 'ג' },
  { name: 'Feedback', desc: ' outcome ג€” win/lose', signal: 'FRN ג€” 200ms', area: 'anterior cingulate', icon: 'נ“' },
  { name: 'Adjustment', desc: ' slowing ג€” ׳–׳”׳™׳¨׳•׳×', signal: 'post-error slowing', area: 'prefrontal', icon: 'נ¢' },
  { name: 'Learning', desc: ' from mistakes ג€” ׳׳׳©׳§', signal: 'dopamine dip', area: 'basal ganglia', icon: 'נ“' },
]

export default function BrainErrorMonitoring() {
  return (
    <BrainCard
      title="׳׳•׳ ׳™׳˜׳•׳¨ ׳©׳’׳™׳׳•׳×"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳׳–׳”׳” ׳•׳׳×׳§׳ ׳˜׳¢׳•׳™׳•׳×"
      icon="ג ן¸"
      functions={TYPES}
      accent="secondary"
    />
  )
}
