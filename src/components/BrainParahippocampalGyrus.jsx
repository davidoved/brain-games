import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” encoding', role: 'transfers info into hippocampus', icon: 'נ§ ' },
  { name: 'Scene', desc: '׳×׳׳•׳ ׳” ג€” scene analysis', role: 'PPA: parahippocampal place area', icon: 'נ–¼ן¸' },
  { name: 'Context', desc: '׳”׳§׳©׳¨ ג€” episodic', role: 'encodes spatial & temporal context', icon: 'נ“' },
  { name: 'Alzheimer', desc: '׳׳׳¦׳”׳™׳™׳׳¨ ג€” early atrophy', role: 'among first regions to degenerate', icon: 'נ§¬' },
  { name: 'Navigation', desc: '׳ ׳™׳•׳•׳˜ ג€” landmarks', role: 'processes familiar environmental cues', icon: 'נ§­' },
]

export default function BrainParahippocampalGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳₪׳¨׳”-׳”׳™׳₪׳•׳§׳׳₪׳׳™"
      subtitle="Parahippocampal Gyrus ג€” ׳©׳¢׳¨ ׳׳–׳™׳›׳¨׳•׳ ׳•׳׳ ׳™׳•׳•׳˜."
      icon="נן¸"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
