import BrainCard from './BrainCard'

const PHASES = [
  { name: '׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', desc: '׳׳•׳“׳¢ ג€” ׳—׳©׳™׳‘׳” ׳¢׳ ׳›׳ ׳¦׳¢׳“', brain: 'prefrontal cortex', icon: 'נ§ ' },
  { name: '׳‘׳™׳ ׳™׳™׳', desc: '׳₪׳—׳•׳× ׳׳•׳“׳¢ ג€” ׳›׳׳” ׳¦׳¢׳“׳™׳ ׳™׳—׳“', brain: 'basal ganglia + PFC', icon: 'נ”„' },
  { name: '׳׳•׳˜׳•׳׳˜׳™', desc: '׳׳ ׳׳•׳“׳¢ ג€” ׳׳‘׳׳™ ׳׳—׳©׳•׳‘', brain: 'basal ganglia, cerebellum', icon: 'ג¡' },
  { name: '׳׳™׳•׳׳ ׳•׳×', desc: '׳׳•׳©׳׳ ג€” ׳׳ ׳ ׳©׳›׳—', brain: 'procedural memory consolidated', icon: 'נ’×' },
]

export default function BrainSkillMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳׳™׳•׳׳ ׳•׳™׳•׳×"
      subtitle="Procedural ג€” ׳™׳“׳¢ ׳׳™׳"
      icon="נ¹"
      functions={PHASES}
      accent="warning"
    />
  )
}
