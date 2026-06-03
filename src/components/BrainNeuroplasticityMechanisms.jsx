import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Synaptic', desc: '׳—׳™׳–׳•׳§/׳”׳—׳׳©׳” ג€” LTP/LTD', speed: '׳“׳§׳•׳×-׳©׳¢׳•׳×', duration: 'short-term', icon: 'נ”—' },
  { name: 'Structural', desc: 'spine growth ג€” dendrite remodeling', speed: '׳™׳׳™׳', duration: 'long-term', icon: 'נ³' },
  { name: 'Homeostatic', desc: 'global scaling ג€” ׳׳™׳–׳•׳', speed: '׳©׳¢׳•׳×-׳™׳׳™׳', duration: 'stabilizes', icon: 'ג–ן¸' },
  { name: 'Metaplasticity', desc: 'plasticity of plasticity ג€” sliding threshold', speed: '׳׳¨׳•׳', duration: 'regulates', icon: 'נ“' },
  { name: 'Network', desc: 'rewiring ג€” new connections', speed: '׳©׳‘׳•׳¢׳•׳×-׳—׳•׳“׳©׳™׳', duration: 'permanent', icon: 'נ•¸ן¸' },
]

export default function BrainNeuroplasticityMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳׳¡׳˜׳™׳•׳×"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳׳©׳×׳ ׳” ג€” 5 ׳¨׳׳•׳×"
      icon="נ”„"
      functions={MECHANISMS}
      accent="coral"
    />
  )
}
