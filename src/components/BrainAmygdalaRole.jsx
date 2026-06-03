import BrainCard from './BrainCard'

const ROLES = [
  { name: '׳¢׳™׳‘׳•׳“ ׳₪׳—׳“', desc: '׳׳–׳”׳” ׳׳™׳•׳׳™׳ ׳•׳׳₪׳¢׳™׳ ׳×׳’׳•׳‘׳× ׳‘׳¨׳™׳—׳”', icon: 'נ˜°' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™', desc: '׳§׳•׳©׳¨ ׳¨׳’׳©׳•׳× ׳׳׳™׳¨׳•׳¢׳™׳ ׳•׳׳§׳•׳׳•׳×', icon: 'נ’­' },
  { name: '׳‘׳§׳¨׳× ׳×׳©׳•׳§׳”', desc: '׳׳©׳₪׳™׳¢ ׳¢׳ ׳‘׳—׳™׳¨׳” ׳•׳×׳’׳׳•׳', icon: 'ג₪ן¸' },
  { name: '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', desc: '׳§׳•׳¨׳ ׳‘׳™׳˜׳•׳™׳™ ׳₪׳ ׳™׳ ׳•׳¨׳’׳©׳•׳×', icon: 'נ˜' },
]

export default function BrainAmygdalaRole() {
  return (
    <BrainCard
      title="׳×׳₪׳§׳™׳“׳™ ׳”׳׳׳™׳’׳“׳׳”"
      subtitle="׳׳¨׳›׳– ׳”׳¨׳’׳© ׳•׳”׳₪׳—׳“"
      icon="נ§¨"
      functions={ROLES}
      accent="coral"
    />
  )
}
