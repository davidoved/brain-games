import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳¢׳™׳›׳•׳', desc: '׳׳¢׳‘׳™׳¨ ׳׳•׳×׳•׳× ׳׳׳¢׳™׳™׳ ׳׳׳•׳—', direction: 'ג†‘ ׳׳׳•׳—', icon: 'נ½ן¸' },
  { name: '׳¨׳’׳™׳¢׳”', desc: '׳׳₪׳¢׳™׳ ׳׳× ׳”׳₪׳¨׳¡׳™׳׳₪׳˜׳˜׳™׳×', direction: 'ג†“ ׳׳’׳•׳£', icon: 'נ˜' },
  { name: '׳“׳׳§׳×', desc: '׳׳¢׳›׳‘׳× ׳“׳׳§׳× ׳“׳¨׳ ׳”׳¦׳‘׳', direction: 'ג†”ן¸ ׳“׳•-׳›׳™׳•׳•׳ ׳™', icon: 'נ”¥' },
  { name: '׳¨׳’׳©', desc: '90% ׳׳”׳¡׳™׳‘׳™׳ ׳¢׳•׳׳™׳ ׳׳׳•׳—', direction: 'ג†‘ ׳׳׳•׳—', icon: 'נ’­' },
]

export default function BrainVagusNerve() {
  return (
    <BrainCard
      title="׳¢׳¦׳‘ ׳”׳•׳•׳’׳•׳¡"
      subtitle="׳”׳›׳‘׳™׳© ׳”׳׳”׳™׳¨ ׳‘׳™׳ ׳׳¢׳™׳™׳ ׳׳׳•׳—"
      icon="נ§­"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
