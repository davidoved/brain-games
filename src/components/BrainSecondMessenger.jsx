import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Messenger', desc: '׳׳¡׳¨׳ ׳©׳ ׳™׳•׳ ׳™', definition: 'intracellular signal', icon: 'נ“¨' },
  { name: 'cAMP', desc: 'cyclic AMP', source: 'adenylyl cyclase', icon: 'נ’«' },
  { name: 'Ca2', desc: 'Caֲ²ג÷', role: 'ubiquitous ג€” muscles, neurons', icon: 'ג¡' },
  { name: 'NO', desc: '׳—׳ ׳§׳ ׳—׳“-׳—׳׳¦׳ ׳™', unique: 'diffuses across membranes', icon: 'נ’¨' },
  { name: 'Amplification', desc: '׳”׳’׳‘׳¨׳”', mechanism: '1 receptor ג†’ 1000 proteins', icon: 'נ“¢' },
]

export default function BrainSecondMessenger() {
  return (
    <BrainCard
      title="׳׳¡׳¨׳ ׳™׳ ׳©׳ ׳™׳•׳ ׳™׳™׳"
      subtitle="׳”׳”׳•׳“׳¢׳•׳× ׳”׳₪׳ ׳™׳׳™׳•׳×"
      icon="נ“¨"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
