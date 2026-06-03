import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳©׳¢׳¨ ׳׳§׳׳™׳₪׳”', desc: '׳׳¢׳‘׳™׳¨ ׳׳™׳“׳¢ ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳׳™׳₪׳”', icon: 'נ×' },
  { name: '׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™', desc: '׳×׳׳™ ׳׳§׳•׳ ג€” ׳™׳•׳“׳¢ ׳׳™׳₪׳” ׳׳ ׳™', icon: 'נ—÷ן¸' },
  { name: '׳–׳׳', desc: '׳×׳׳™ ׳–׳׳ ג€” ׳™׳•׳“׳¢ ׳׳×׳™ ׳“׳‘׳¨׳™׳ ׳§׳¨׳•', icon: 'ג°' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™', desc: '׳׳§׳©׳¨ ׳׳™׳¨׳•׳¢ ׳׳׳§׳•׳ ׳•׳׳–׳׳', icon: 'נ“–' },
]

export default function BrainEntorhinalCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳׳ ׳×׳•׳¨׳™׳ ׳׳™"
      subtitle="׳©׳¢׳¨ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳ ׳™׳•׳•׳˜"
      icon="נ—ן¸"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
