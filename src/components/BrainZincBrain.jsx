import BrainCard from './BrainCard'

const ROLES = [
  { name: '׳¡׳™׳ ׳₪׳˜׳™', desc: 'Vesicles ׳©׳—׳¨׳•׳¨ ג€” glutamate, GABA', where: 'synaptic cleft', icon: 'ג¡' },
  { name: '׳׳׳™׳“׳” ׳•׳–׳™׳›׳¨׳•׳', desc: 'LTP ג€” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳¡׳•׳×', where: 'hippocampus', icon: 'נ“' },
  { name: '׳׳¦׳‘ ׳¨׳•׳—', desc: '׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳“׳•׳₪׳׳™׳ ג€” ׳“׳™׳›׳׳•׳', where: 'prefrontal cortex', icon: 'נ˜' },
  { name: '׳—׳¡׳ ׳“׳-׳׳•׳—', desc: 'tight junctions ג€” ׳”׳’׳ ׳”', where: 'blood-brain barrier', icon: 'נ›¡ן¸' },
  { name: '׳׳—׳¡׳•׳¨', desc: 'ADHD, ׳“׳™׳›׳׳•׳, ׳™׳¨׳™׳“׳” ׳‘׳×׳₪׳§׳•׳“ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', where: '׳‘׳›׳ ׳”׳׳•׳—', icon: 'ג ן¸' },
]

export default function BrainZincBrain() {
  return (
    <BrainCard
      title="׳׳‘׳¥ ׳•׳׳•׳—"
      subtitle="׳™׳•׳×׳¨ ׳׳‘׳¥ ׳‘׳׳•׳— ׳׳‘׳›׳ ׳׳™׳‘׳¨ ׳׳—׳¨"
      icon="ג™ן¸"
      functions={ROLES}
      accent="success"
    />
  )
}
