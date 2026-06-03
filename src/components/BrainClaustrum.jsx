import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Consciousness', desc: '׳×׳•׳“׳¢׳” ג€” binding', role: 'Crick & Koch ג€” "on/off switch"', icon: 'נ’¡' },
  { name: 'Network Hub', desc: '׳׳¨׳›׳– ג€” connectivity', role: 'most connected cmֲ² in cortex', icon: 'נ•¸ן¸' },
  { name: 'Seizure', desc: '׳₪׳¨׳›׳•׳¡ ג€” focal', role: 'claustrum stimulation ג†’ arrest', icon: 'ג¡' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” salience', role: 'coordinate cross-modal attention', icon: 'נ‘ן¸' },
  { name: 'Mystery', desc: '׳×׳¢׳׳•׳׳” ג€” unknown', role: 'least studied cortical region', icon: 'ג“' },
]

export default function BrainClaustrum() {
  return (
    <BrainCard
      title="׳”׳§׳׳•׳¡׳˜׳¨׳•׳"
      subtitle="׳”׳׳×׳’ ׳©׳ ׳”׳×׳•׳“׳¢׳” ג€” ׳׳₪׳™ ׳§׳¨׳™׳§ ׳•׳§׳•׳."
      icon="נ”®"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
