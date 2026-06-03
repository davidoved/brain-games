import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dopamine', desc: '׳“׳•׳₪׳׳™׳ ג€” regulation', role: 'dysregulated dopamine in frontal-striatal circuits', icon: 'ג¡' },
  { name: 'Prefrontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” cortex', role: 'underactive executive function networks', icon: 'נ§ ' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” deficit', role: 'sustained attention & focus difficulties', icon: 'נ¯' },
  { name: 'Hyperactivity', desc: '׳”׳™׳₪׳¨׳׳§׳˜׳™׳‘׳™׳•׳× ג€” motor', role: 'excessive motor activity & impulsivity', icon: 'נƒ' },
  { name: 'Stimulants', desc: '׳׳׳¨׳™׳¦׳™׳ ג€” treatment', role: 'methylphenidate normalizes dopamine', icon: 'נ’' },
]

export default function BrainADHD() {
  return (
    <BrainCard
      title="ADHD ג€” ׳”׳₪׳¨׳¢׳× ׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳–"
      subtitle="ADHD ג€” ׳¨׳©׳×׳•׳× ׳§׳©׳‘ ׳•׳“׳•׳₪׳׳™׳."
      icon="נ¯"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
