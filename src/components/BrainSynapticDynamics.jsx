import BrainCard from './BrainCard'

const PHENOMENA = [
  { name: 'Short-term', desc: 'facilitation, depression', duration: 'ms to seconds', icon: 'ג±ן¸' },
  { name: 'Long-term', desc: 'LTP, LTD', duration: 'minutes to lifetime', icon: 'נ“' },
  { name: 'Homeostatic', desc: 'global scaling', function: 'maintain stability', icon: 'ג–ן¸' },
  { name: 'Metaplasticity', desc: 'plasticity of plasticity', function: 'sliding threshold', icon: 'נ“' },
  { name: 'STDP', desc: 'spike-timing dependent', rule: 'pre before post = LTP', icon: 'ג°' },
]

export default function BrainSynapticDynamics() {
  return (
    <BrainCard
      title="׳“׳™׳ ׳׳™׳§׳” ׳¡׳™׳ ׳₪׳˜׳™׳×"
      subtitle="׳”׳§׳©׳¨ ׳׳©׳×׳ ׳” ג€” ׳–׳™׳›׳¨׳•׳ ׳ ׳•׳¦׳¨"
      icon="נ”—"
      functions={PHENOMENA}
      accent="success"
    />
  )
}
