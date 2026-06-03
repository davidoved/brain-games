import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Lion', desc: '׳׳•׳§׳“׳ ׳‘׳‘׳•׳§׳¨', role: 'peak before noon', icon: 'נ¦' },
  { name: 'Bear', desc: '׳׳׳¦׳¢ ׳”׳“׳¨׳', role: 'follows solar cycle', icon: 'נ»' },
  { name: 'Wolf', desc: '׳׳™׳׳™', role: 'peak evening', icon: 'נ÷' },
  { name: 'Dolphin', desc: '׳§׳©׳” ׳׳”׳™׳¨׳“׳', role: 'midday productivity', icon: 'נ¬' }
]

export default function BrainChronotype() {
  return (
    <BrainCard
      title="׳›׳¨׳•׳ ׳•׳˜׳™׳₪"
      subtitle="׳¡׳•׳’ ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™."
      icon="נ•"
      functions={ITEMS}
      accent="warning"
    />
  )
}
