import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Self', desc: '׳¢׳¦׳׳™ ג€” awareness', role: 'self-referential processing & consciousness', icon: 'נ×' },
  { name: 'DMN', desc: 'DMN ג€” hub', role: 'major hub of default mode network', icon: 'נ' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” episodic', role: 'retrieval of episodic memories', icon: 'נ§ ' },
  { name: 'Imagery', desc: '׳“׳׳™׳•׳ ג€” visual', role: 'mental imagery & scene construction', icon: 'נ–¼ן¸' },
  { name: 'Consciousness', desc: '׳׳•׳“׳¢׳•׳× ג€” core', role: 'among most active regions during rest', icon: 'ג¨' },
]

export default function BrainPrecuneus() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳§׳•׳ ׳׳•׳¡"
      subtitle="Precuneus ג€” ׳׳¨׳›׳– ׳”׳׳•׳“׳¢׳•׳× ׳•׳”׳¢׳¦׳׳™."
      icon="נ×"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
