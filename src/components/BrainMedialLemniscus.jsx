import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sensory', desc: '׳—׳™׳©׳×׳™ ג€” discriminative', role: 'carries fine touch, vibration, proprioception', icon: 'נ‘†' },
  { name: 'Cross', desc: '׳—׳¦׳™׳™׳” ג€” decussation', role: 'crossed at medulla ג†’ ascends to thalamus', icon: 'ג‚ן¸' },
  { name: 'Thalamus', desc: '׳×׳׳׳•׳¡ ג€” VPL', role: 'synapses in ventral posterolateral nucleus', icon: 'נ”€' },
  { name: 'Somatosensory', desc: '׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™ ג€” cortex', role: 'projects to primary somatosensory cortex', icon: 'נ§ ' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” contralateral', role: 'loss of fine touch on opposite side', icon: 'ג ן¸' },
]

export default function BrainMedialLemniscus() {
  return (
    <BrainCard
      title="׳”׳׳׳ ׳™׳¡׳§׳•׳¡ ׳”׳׳“׳™׳׳׳™"
      subtitle="Medial Lemniscus ג€” ׳׳¡׳׳•׳ ׳”׳׳’׳¢ ׳”׳¢׳“׳™׳."
      icon="נ“"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
