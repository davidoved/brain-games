import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” leg/foot', role: 'motor control of leg & foot', icon: 'נ¦µ' },
  { name: 'Sensory', desc: '׳—׳•׳© ג€” leg/foot', role: 'sensory processing from leg & foot', icon: 'נ¦¶' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” medial', role: 'medial surface of frontal/parietal lobes', icon: 'נ“' },
  { name: 'Micturition', desc: '׳©׳×׳ ג€” control', role: 'voluntary control of urination', icon: 'נ»' },
  { name: 'Defecation', desc: '׳¦׳•׳׳” ג€” control', role: 'voluntary control of defecation', icon: 'נ½' },
]

export default function BrainParacentralLobule() {
  return (
    <BrainCard
      title="׳”׳׳•׳ ׳™׳× ׳”׳₪׳¨׳”-׳׳¨׳›׳–׳™׳×"
      subtitle="Paracentral Lobule ג€” ׳¨׳’׳׳™׳™׳ ׳•׳©׳׳₪׳•׳—׳™׳×."
      icon="נ¦µ"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
