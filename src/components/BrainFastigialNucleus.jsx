import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Balance', desc: '׳©׳™׳•׳•׳™ ׳׳©׳§׳ ג€” vestibular', role: 'fastigial nuclei control posture & gait', icon: 'ג–ן¸' },
  { name: 'Eye', desc: '׳¢׳™׳ ג€” saccades', role: 'coordinates eye movements with head', icon: 'נ‘ן¸' },
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” output', role: 'projects to reticular formation & thalamus', icon: 'נ‹ן¸' },
  { name: 'Tremor', desc: '׳¨׳¢׳“ ג€” lesion', role: 'damage ג†’ truncal ataxia & instability', icon: 'נ’¢' },
  { name: 'Vestibulo', desc: '׳•׳¡׳˜׳™׳‘׳•׳׳¨׳™ ג€” reflex', role: 'integrates vestibular & cerebellar info', icon: 'נ€' },
]

export default function BrainFastigialNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳׳¦׳¢׳™"
      subtitle="Fastigial Nucleus ג€” ׳©׳™׳•׳•׳™ ׳׳©׳§׳ ׳•׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳×."
      icon="נ¯"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
