import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dopamine', desc: '׳“׳•׳₪׳׳™׳ ג€” hypothesis', role: 'hyperdopaminergia in mesolimbic pathway', icon: 'ג¡' },
  { name: 'Glutamate', desc: '׳’׳׳•׳˜׳׳˜ ג€” NMDA', role: 'NMDA receptor hypofunction theory', icon: 'נ§×' },
  { name: 'Hallucinations', desc: '׳”allucinations ג€” auditory', role: 'aberrant salience in auditory cortex', icon: 'נ‘‚' },
  { name: 'Frontal', desc: '׳§׳“׳׳™ ג€” hypofrontality', role: 'decreased prefrontal metabolism', icon: 'נ§ ' },
  { name: 'Negative', desc: '׳¡׳™׳׳₪׳˜׳•׳׳™׳ ׳©׳׳™׳׳™׳™׳ ג€” flat', role: 'reduced motivation & emotional expression', icon: 'נ˜' },
]

export default function BrainSchizophrenia() {
  return (
    <BrainCard
      title="׳¡׳›׳™׳–׳•׳₪׳¨׳ ׳™׳”"
      subtitle="Schizophrenia ג€” ׳“׳•׳₪׳׳™׳, ׳’׳׳•׳˜׳׳˜ ׳•׳×׳₪׳™׳¡׳”."
      icon="נ€"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
