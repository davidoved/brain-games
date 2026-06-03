import BrainCard from './BrainCard'

const BOOSTERS = [
  { name: '׳©׳׳©', icon: 'ג˜€ן¸', effect: '+15%', desc: '׳—׳©׳™׳₪׳” ׳׳׳•׳¨ ׳™׳•׳' },
  { name: '׳¡׳₪׳•׳¨׳˜', icon: 'נƒ', effect: '+20%', desc: '30 ׳“׳§׳•׳× ׳₪׳¢׳™׳׳•׳×' },
  { name: '׳—׳‘׳¨׳”', icon: 'נ‘¥', effect: '+10%', desc: '׳₪׳’׳™׳©׳” ׳¢׳ ׳—׳‘׳¨' },
  { name: '׳׳¨׳•׳—׳” ׳‘׳¨׳™׳׳”', icon: 'נ¥—', effect: '+12%', desc: '׳˜׳¨׳™׳₪׳˜׳•׳₪׳ ׳׳”׳׳–׳•׳' },
  { name: '׳©׳™׳ ׳”', icon: 'נ˜´', effect: '+25%', desc: '7-9 ׳©׳¢׳•׳× ׳׳™׳›׳•׳×' },
  { name: '׳˜׳‘׳¢', icon: 'נ²', effect: '+10%', desc: '30 ׳“׳§׳•׳× ׳‘׳˜׳‘׳¢' },
]

export default function BrainSerotoninMood() {
  return (
    <BrainCard
      title="׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳•׳׳¦׳‘ ׳¨׳•׳—"
      subtitle=""
      icon="נ’"
      functions={BOOSTERS}
      accent="success"
    />
  )
}
