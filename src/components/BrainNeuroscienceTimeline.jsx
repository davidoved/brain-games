import BrainCard from './BrainCard'

const ITEMS = [
  { name: '׳×׳•׳‘׳ ׳” 1', desc: '׳”׳™׳‘׳˜ ׳¨׳׳©׳•׳ ׳©׳ ׳¦׳™׳¨ ׳ ׳•׳™׳¨׳•׳׳“׳¢', role: '׳׳—׳§׳¨ ׳¢׳“׳›׳ ׳™', icon: 'נ§ ' },
  { name: '׳×׳•׳‘׳ ׳” 2', desc: '׳”׳™׳‘׳˜ ׳©׳ ׳™ ׳©׳ ׳¦׳™׳¨ ׳ ׳•׳™׳¨׳•׳׳“׳¢', role: '׳™׳™׳©׳•׳׳™׳ ׳§׳׳™׳ ׳™׳™׳', icon: 'נ”¬' },
  { name: '׳×׳•׳‘׳ ׳” 3', desc: '׳”׳™׳‘׳˜ ׳©׳׳™׳©׳™ ׳©׳ ׳¦׳™׳¨ ׳ ׳•׳™׳¨׳•׳׳“׳¢', role: '׳‘׳™׳¦׳•׳¢׳™׳ ׳׳•׳—׳™׳™׳', icon: 'ג¡' },
  { name: '׳×׳•׳‘׳ ׳” 4', desc: '׳”׳™׳‘׳˜ ׳¨׳‘׳™׳¢׳™ ׳©׳ ׳¦׳™׳¨ ׳ ׳•׳™׳¨׳•׳׳“׳¢', role: '׳—׳™׳“׳•׳©׳™׳ ׳׳“׳¢׳™׳™׳', icon: 'נ“' }
]

export default function BrainNeuroscienceTimeline() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ ׳”׳–׳׳ ׳©׳ ׳”׳׳“׳¢ ׳”׳׳•׳—׳™"
      subtitle="22 ׳׳™׳stones ג€” ׳-Erasistratus ׳•׳¢׳“ Neuralink."
      icon="נ“"
      functions={ITEMS}
      accent="success"
    />
  )
}
