import BrainCard from './BrainCard'

const SYSTEMS = [
  { name: 'Mirror Neurons', desc: '׳₪׳•׳¢׳׳™׳ ׳‘׳¨׳׳™׳™׳” ׳•׳‘׳¢׳©׳™׳™׳”', area: 'premotor, parietal', icon: 'נ×' },
  { name: 'IFG', desc: 'inferior frontal ג€” ׳”׳‘׳ ׳× ׳›׳•׳•׳ ׳”', area: 'Broca adjacent', icon: 'נ§ ' },
  { name: 'IPL', desc: 'inferior parietal ג€” ׳׳™׳₪׳•׳™ ׳₪׳¢׳•׳׳”', area: 'somatosensory', icon: 'נ“' },
  { name: 'STS', desc: 'superior temporal ג€” ׳×׳ ׳•׳¢׳” ׳‘׳™׳•׳׳•׳’׳™׳×', area: 'visual stream', icon: 'נ‘ן¸' },
  { name: 'Imitation', desc: '׳׳׳™׳“׳” ׳—׳‘׳¨׳×׳™׳× ג€” ׳×׳™׳ ׳•׳§׳•׳×', area: 'full MNS', icon: 'נ‘¶' },
]

export default function BrainActionObservation() {
  return (
    <BrainCard
      title="׳×׳¦׳₪׳™׳× ׳‘׳₪׳¢׳•׳׳”"
      subtitle="׳׳¨׳׳” ג€” ׳׳•׳— ׳׳“׳׳”"
      icon="נ‘€"
      functions={SYSTEMS}
      accent="primary"
    />
  )
}
