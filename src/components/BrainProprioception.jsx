import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Sense', desc: '׳×׳—׳•׳©׳” ׳©׳ ׳”׳׳™׳§׳•׳', what: '׳׳™׳₪׳” ׳”׳’׳•׳£ ׳‘׳™׳—׳¡ ׳׳׳§׳•׳', icon: 'נ₪' },
  { name: 'Muscle', desc: '׳§׳•׳׳˜׳ ׳™ ׳©׳¨׳™׳¨', signal: 'spindle fibers', icon: 'נ’×' },
  { name: 'Joint', desc: '׳§׳•׳׳˜׳ ׳™ ׳׳₪׳¨׳§', signal: 'Golgi tendon organs', icon: 'נ¦´' },
  { name: 'Parietal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™', role: '׳׳₪׳× ׳’׳•׳£ + ׳׳¨׳—׳‘', icon: 'נ§ ' },
  { name: 'Loss', desc: '׳׳™׳‘׳•׳“ ׳×׳—׳•׳©׳” ׳¢׳¦׳׳™׳×', cause: '׳₪׳’׳™׳¢׳” ׳‘׳¢׳¦׳‘׳™׳ ׳”׳™׳§׳₪׳™׳™׳', icon: 'ג ן¸' },
]

export default function BrainProprioception() {
  return (
    <BrainCard
      title="׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”"
      subtitle="׳׳“׳¢׳× ׳׳™׳₪׳” ׳”׳’׳•׳£ ׳‘׳׳™ ׳׳¨׳׳•׳×"
      icon="נ₪"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
