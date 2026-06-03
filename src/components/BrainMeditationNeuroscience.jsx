import BrainCard from './BrainCard'

const EFFECTS = [
  { name: 'DMN', desc: 'default mode ג†“ ג€” mind wandering', change: 'less self-referential', icon: 'נ§˜' },
  { name: 'Amygdala', desc: 'fear center ג€” smaller', change: 'stress response ג†“', icon: 'נ˜°' },
  { name: 'Hippocampus', desc: 'memory ג€” thicker', change: 'learning ג†‘', icon: 'נ—÷ן¸' },
  { name: 'Cortical Thickness', desc: 'attention areas ג€” thicker', change: 'sustained attention', icon: 'נ§ ' },
  { name: 'Gamma', desc: '40 Hz ג€” binding', change: 'consciousness, compassion', icon: 'ג¨' },
]

export default function BrainMeditationNeuroscience() {
  return (
    <BrainCard
      title="׳׳“׳™׳˜׳¦׳™׳” ג€” ׳ ׳•׳™׳¨׳•׳׳“׳¢"
      subtitle="׳׳™׳ ׳׳“׳™׳˜׳¦׳™׳” ׳׳©׳ ׳” ׳׳•׳—"
      icon="נ§˜"
      functions={EFFECTS}
      accent="coral"
    />
  )
}
