import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Reward', desc: '׳×׳’׳׳•׳ ג€” pleasure center', role: 'dopamine release ג†’ motivation & pleasure', icon: 'נ’°' },
  { name: 'Addiction', desc: '׳”׳×׳׳›׳¨׳•׳× ג€” craving', role: 'hyperactivation ג†’ compulsive seeking', icon: 'נ¬' },
  { name: 'Motivation', desc: '׳׳•׳˜׳™׳‘׳¦׳™׳” ג€” drive', role: 'salience ג†’ goal-directed behavior', icon: 'נ€' },
  { name: 'Learning', desc: '׳׳׳™׳“׳” ג€” reinforcement', role: 'associates cues with rewards', icon: 'נ“' },
  { name: 'Social', desc: '׳—׳‘׳¨׳” ג€” bonding', role: 'oxytocin-dopamine interaction ג†’ trust', icon: 'נ₪' },
]

export default function BrainNucleusAccumbens() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳”׳׳§׳•׳׳‘׳ ׳¡"
      subtitle="Nucleus Accumbens ג€” ׳׳¨׳›׳– ׳”׳×׳’׳׳•׳ ׳•׳”׳”׳ ׳׳”."
      icon="נ’"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
