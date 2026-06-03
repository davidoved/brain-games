import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sensory', desc: '׳—׳™׳©׳×׳™ ג€” input', role: 'receives primary afferent sensory fibers', icon: 'נ‘†' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” relay', role: 'synapse for nociceptive neurons', icon: 'נ©¹' },
  { name: 'Substantia', desc: ' gelatinosa ג€” layer II', role: 'substantia gelatinosa for pain modulation', icon: 'נ§ˆ' },
  { name: 'Reflex', desc: '׳¨׳₪׳׳§׳¡ ג€” arc', role: 'interneurons for spinal reflexes', icon: 'ג¡' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” dorsal', role: 'posterior (dorsal) region of spinal gray', icon: 'נ”¼' },
]

export default function BrainDorsalHorn() {
  return (
    <BrainCard
      title="׳”׳§׳¨׳ ׳”׳’׳‘׳™׳×"
      subtitle="Dorsal Horn ג€” ׳”׳©׳¢׳¨ ׳”׳—׳™׳©׳×׳™ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”."
      icon="נ”¼"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
