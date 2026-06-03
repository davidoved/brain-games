import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Cranial', desc: '׳¢׳¦׳‘׳™ ׳’׳•׳׳’׳•׳׳× ג€” motor', role: 'voluntary control of cranial nerves', icon: 'נ§ ' },
  { name: 'Bilateral', desc: '׳“׳•-׳¦׳“׳“׳™ ג€” mostly', role: 'most nuclei receive bilateral input', icon: 'ג†”ן¸' },
  { name: 'Facial', desc: '׳₪׳ ׳™׳ ג€” exception', role: 'lower face = contralateral only', icon: 'נ˜' },
  { name: 'Speech', desc: '׳“׳™׳‘׳•׳¨ ג€” articulation', role: 'controls muscles for speech', icon: 'נ’¬' },
  { name: 'Swallow', desc: '׳‘׳׳™׳¢׳” ג€” control', role: 'coordinates swallowing muscles', icon: 'נ¥₪' },
]

export default function BrainCorticobulbarTract() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳§׳•׳¨׳˜׳™׳§׳•-׳‘׳•׳׳‘׳¨׳™"
      subtitle="Corticobulbar Tract ג€” ׳©׳׳™׳˜׳” ׳׳•׳˜׳•׳¨׳™׳× ׳‘׳¨׳׳©."
      icon="נ§ "
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
