import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Event-based', desc: '׳›׳©׳׳©׳”׳• ׳§׳•׳¨׳” ג€” ׳×׳–׳›׳•׳¨', example: '׳›׳©׳׳¨׳׳” ׳׳™׳™׳ ג€” ׳¢׳ ׳”', brain: 'hippocampus + PFC', icon: 'נ””' },
  { name: 'Time-based', desc: '׳‘׳©׳¢׳” ׳׳¡׳•׳™׳׳× ג€” ׳×׳–׳›׳•׳¨', example: '׳‘-18:00 ג€” ׳§׳— ׳×׳¨׳•׳₪׳”', brain: 'prefrontal cortex', icon: 'ג°' },
  { name: 'Activity-based', desc: '׳׳—׳¨׳™ ׳₪׳¢׳•׳׳” ג€” ׳×׳–׳›׳•׳¨', example: '׳׳—׳¨׳™ ׳׳¨׳•׳—׳” ג€” ׳¦׳—׳¦׳— ׳©׳™׳ ׳™׳™׳', brain: 'basal ganglia', icon: 'נ”„' },
  { name: '׳”׳¦׳׳—׳”', desc: '׳¨׳׳–׳™׳ ׳‘׳¨׳•׳¨׳™׳ ג€” ׳׳ ׳׳©׳›׳•׳—', example: 'sticky notes, alarms', brain: 'external cues', icon: 'ג…' },
  { name: '׳›׳™׳©׳׳•׳', desc: '׳׳©׳›׳•׳— ג€” ׳׳ ׳¨׳¦׳•׳™ ׳׳‘׳ ׳§׳•׳¨׳”', example: '׳׳׳ ׳¨׳׳– ג€” ׳ ׳›׳©׳', brain: 'aging ג†“, stress ג†“', icon: 'ג' },
]

export default function BrainIntentionMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳¢׳×׳™׳“׳™"
      subtitle="Prospective ג€” ׳×׳–׳›׳•׳¨ ׳׳¢׳©׳•׳×..."
      icon="נ“"
      functions={TYPES}
      accent="accent"
    />
  )
}
