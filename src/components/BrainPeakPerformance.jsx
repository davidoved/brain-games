import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳¨׳™׳›׳•׳– ׳׳׳', icon: 'נ¯', tip: '׳”׳¡׳¨ ׳׳₪׳¨׳™׳¢׳™׳' },
  { name: '׳׳ ׳¨׳’׳™׳” ׳’׳‘׳•׳”׳”', icon: 'ג¡', tip: '׳™׳©׳ ׳׳¡׳₪׳™׳§' },
  { name: '׳׳—׳¥ ׳ ׳׳•׳', icon: 'נ˜', tip: '׳ ׳©׳•׳ ׳¢׳׳•׳§' },
  { name: '׳׳•׳˜׳™׳‘׳¦׳™׳”', icon: 'נ”¥', tip: '׳–׳›׳•׳¨ ׳׳× ׳”׳׳˜׳¨׳”' },
  { name: '׳–׳¨׳™׳׳”', icon: 'נ', tip: '׳”׳×׳—׳ ׳‘׳§׳˜׳' },
]

export default function BrainPeakPerformance() {
  return (
    <BrainCard
      title="׳‘׳™׳¦׳•׳¢׳™׳ ׳₪׳¡׳’׳™׳™׳"
      subtitle=""
      icon="נ”ן¸"
      functions={FACTORS}
      accent="secondary"
    />
  )
}
