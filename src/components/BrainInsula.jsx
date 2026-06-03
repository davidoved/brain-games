import BrainCard from './BrainCard'

const ROLES = [
  { name: '׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”', desc: '׳׳¨׳’׳™׳© ׳׳× ׳§׳¦׳‘ ׳”׳׳‘, ׳”׳ ׳©׳™׳׳”, ׳”׳¨׳¢׳‘', icon: 'ג₪ן¸' },
  { name: '׳¨׳’׳©', desc: '׳׳¢׳‘׳“ ׳×׳—׳•׳©׳•׳× ׳‘׳˜׳ ג€” "׳×׳—׳•׳©׳× ׳‘׳˜׳"', icon: 'נ˜' },
  { name: '׳˜׳¢׳', desc: '׳‘׳•׳¨׳¨ ׳‘׳™׳ ׳׳×׳•׳§, ׳׳׳•׳—, ׳—׳׳•׳¥, ׳׳¨', icon: 'נ‘…' },
  { name: '׳׳׳₪׳×׳™׳”', desc: '׳׳¨׳’׳™׳© ׳׳× ׳›׳׳‘׳ ׳©׳ ׳׳—׳¨׳™׳', icon: 'נ₪' },
]

export default function BrainInsula() {
  return (
    <BrainCard
      title="׳׳™׳ ׳¡׳•׳׳”"
      subtitle="׳׳¨׳›׳– ׳”׳׳•׳“׳¢׳•׳× ׳”׳’׳•׳₪׳ ׳™׳×"
      icon="נ«€"
      functions={ROLES}
      accent="accent"
    />
  )
}
