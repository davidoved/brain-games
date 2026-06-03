import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Prediction', desc: 'expected vs. actual', signal: 'prediction error', icon: 'נ”®' },
  { name: 'Motor', desc: 'efference copy', comparison: 'intended vs. actual', icon: 'נƒ' },
  { name: 'Sensory', desc: 'reafference', comparison: 'self vs. world', icon: 'נ‘ן¸' },
  { name: 'Cerebellar', desc: 'forward model', function: 'smooth movement', icon: 'נ§ ' },
  { name: 'Learning', desc: 'minimize error', result: 'update model', icon: 'נ“' },
]

export default function BrainErrorCorrection() {
  return (
    <BrainCard
      title="׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳×"
      subtitle="׳”׳׳•׳— ׳׳ ׳¡׳” ׳׳—׳–׳•׳× ג€” ׳•׳׳×׳§׳"
      icon="נ”§"
      functions={TYPES}
      accent="success"
    />
  )
}
