import BrainCard from './BrainCard'

const MODES = [
  { name: '׳׳¦׳‘ ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳', desc: '׳׳—׳©׳‘׳•׳× ׳©׳•׳˜׳₪׳•׳×, ׳™׳•׳-׳—׳׳•׳, ׳׳•׳˜׳•׳‘׳™׳•׳’׳¨׳₪׳™׳”', active: true, color: '#a855f7' },
  { name: '׳׳¦׳‘ ׳₪׳¢׳™׳', desc: '׳₪׳•׳§׳•׳¡, ׳׳©׳™׳׳•׳×, ׳¨׳™׳›׳•׳– ׳—׳™׳¦׳•׳ ׳™', active: false, color: '#2ec4b6' },
]

export default function BrainDefaultMode() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳׳¦׳‘ ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳"
      subtitle=""
      icon="נ"
      functions={MODES}
      accent="success"
    />
  )
}
