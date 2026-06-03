import BrainCard from './BrainCard'

const PHASES = [
  { name: '׳‘׳•׳§׳¨', time: '06:00-12:00', cortisol: '׳’׳‘׳•׳”', alert: '׳¢׳•׳׳”', icon: 'נ…' },
  { name: '׳¦׳”׳¨׳™׳™׳', time: '12:00-15:00', cortisol: '׳™׳•׳¨׳“', alert: '׳©׳™׳', icon: 'ג˜€ן¸' },
  { name: '׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳', time: '15:00-18:00', cortisol: '׳ ׳׳•׳', alert: '׳™׳•׳¨׳“', icon: 'נ₪ן¸' },
  { name: '׳¢׳¨׳‘', time: '18:00-22:00', cortisol: '׳ ׳׳•׳', alert: '׳™׳•׳¨׳“', icon: 'נ‡' },
  { name: '׳׳™׳׳”', time: '22:00-06:00', cortisol: '׳ ׳׳•׳', alert: '׳©׳™׳ ׳”', icon: 'נ™' },
]

export default function BrainCircadianRhythm() {
  return (
    <BrainCard
      title="׳§׳¦׳‘ ׳™׳•׳׳™ ׳׳•׳—׳™"
      subtitle=""
      icon="ג°"
      functions={PHASES}
      accent="success"
    />
  )
}
