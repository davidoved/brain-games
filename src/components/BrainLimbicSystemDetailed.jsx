import BrainCard from './BrainCard'

const STRUCTURES = [
  { name: 'Amygdala', desc: 'fear, reward, emotional memory', role: 'fast threat detection', icon: 'נ˜°' },
  { name: 'Hippocampus', desc: 'memory, spatial navigation', role: 'context, episodic', icon: 'נ—÷ן¸' },
  { name: 'Hypothalamus', desc: 'homeostasis, hormones', role: 'hunger, thirst, temp', icon: 'נ¡ן¸' },
  { name: 'Septum', desc: 'pleasure, reward', role: 'stimulation = pleasure', icon: 'נ˜' },
  { name: 'Cingulate', desc: 'emotion-cognition interface', role: 'pain, empathy, error', icon: 'נ”—' },
]

export default function BrainLimbicSystemDetailed() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×"
      subtitle="׳”׳׳•׳— ׳”׳¨׳’׳©׳™ ג€” ׳₪׳ ׳™׳׳™ ׳•׳¢׳×׳™׳§"
      icon="ג₪ן¸"
      functions={STRUCTURES}
      accent="teal"
    />
  )
}
