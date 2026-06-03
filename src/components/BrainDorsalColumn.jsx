import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Touch', desc: '׳׳’׳¢ ג€” fine', role: 'discriminative touch & pressure', icon: 'נ‘†' },
  { name: 'Vibration', desc: '׳¨׳˜׳˜ ג€” sensing', role: 'vibration sense via Pacinian corpuscles', icon: 'נ“³' },
  { name: 'Proprioception', desc: '׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳” ג€” position', role: 'joint position & movement awareness', icon: 'נ§­' },
  { name: 'Ipsilateral', desc: '׳‘׳¦׳“ ג€” same side', role: 'ascends ipsilaterally before crossing', icon: 'ג¡ן¸' },
  { name: 'MedialLemniscus', desc: '׳׳׳ ׳™׳¡׳§׳•׳¡ ׳׳“׳™׳׳׳™ ג€” relay', role: 'synapses in nucleus gracilis/cuneatus', icon: 'נ”—' },
]

export default function BrainDorsalColumn() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳¢׳׳•׳“ ׳”׳’׳‘׳™"
      subtitle="Dorsal Column-Medial Lemniscus ג€” ׳׳’׳¢ ׳¢׳“׳™׳ ׳•׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”."
      icon="נ‘†"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
