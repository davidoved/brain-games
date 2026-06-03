import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Largest', desc: '׳”׳’׳“׳•׳ ג€” nucleus', role: 'largest deep cerebellar nucleus', icon: 'נ”ן¸' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” output', role: 'receives Purkinje cell inhibition', icon: 'נ§ ' },
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” planning', role: 'projects to thalamus ג†’ motor cortex', icon: 'נ‹ן¸' },
  { name: 'Timing', desc: '׳×׳–׳׳•׳ ג€” precision', role: 'critical for precise movement timing', icon: 'ג±ן¸' },
  { name: 'Learning', desc: '׳׳׳™׳“׳” ג€” adaptation', role: 'motor skill acquisition & adaptation', icon: 'נ“' },
]

export default function BrainDentateNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™"
      subtitle="Dentate Nucleus ג€” ׳׳¨׳›׳– ׳”׳₪׳׳˜ ׳©׳ ׳”׳׳•׳©׳׳™׳×."
      icon="נ¦·"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
