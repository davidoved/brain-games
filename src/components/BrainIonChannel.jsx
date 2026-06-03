import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Channel', desc: '׳¢׳¨׳•׳¥ ׳™׳•׳ ׳™', function: '׳׳¢׳‘׳¨ ׳¡׳׳§׳˜׳™׳‘׳™', icon: 'נ×' },
  { name: 'Voltage', desc: '׳×׳׳•׳™ ׳׳×׳—', example: 'Na+, K+ voltage-gated', icon: 'ג¡' },
  { name: 'Ligand', desc: '׳×׳׳•׳™ ׳׳™׳’׳ ׳“', example: 'nicotinic ACh receptor', icon: 'נ”‘' },
  { name: 'Mechanical', desc: '׳׳›׳ ׳™', location: 'touch, hearing', icon: 'נ‘‚' },
  { name: 'PatchClamp', desc: 'patch-clamp', inventors: 'Neher, Sakmann ג€” Nobel 1991', icon: 'נ”¬' },
]

export default function BrainIonChannel() {
  return (
    <BrainCard
      title="׳¢׳¨׳•׳¦׳™ ׳™׳•׳ ׳™׳"
      subtitle="׳”׳©׳¢׳¨׳™׳ ׳©׳ ׳”׳×׳"
      icon="נ×"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
