import BrainCard from './BrainCard'

const STEPS = [
  { name: '׳¨׳׳–', desc: '׳’׳™׳¨׳•׳™ ׳©׳׳¢׳•׳¨׳¨ ׳¨׳¦׳•׳', area: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', color: '#2ec4b6' },
  { name: '׳¨׳¦׳•׳', desc: '׳“׳•׳₪׳׳™׳ ׳¢׳•׳׳” ׳‘׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳', area: 'Ventral Tegmental Area', color: '#a855f7' },
  { name: '׳₪׳¢׳•׳׳”', desc: '׳‘׳™׳¦׳•׳¢ ׳”׳”׳×׳ ׳”׳’׳•׳×', area: '׳׳¢׳¨׳›׳× ׳”׳׳•׳˜׳•׳¨׳™׳×', color: '#f59e0b' },
  { name: '׳×׳’׳׳•׳', desc: '׳©׳—׳¨׳•׳¨ ׳“׳•׳₪׳׳™׳ ג€” ׳¡׳™׳₪׳•׳§', area: 'Nucleus Accumbens', color: '#10b981' },
  { name: '׳׳׳™׳“׳”', desc: '׳”׳׳•׳— ׳׳•׳׳“ ׳׳—׳–׳•׳¨ ׳¢׳ ׳”׳₪׳¢׳•׳׳”', area: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', color: '#ec4899' },
]

export default function BrainRewardPathway() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳×׳’׳׳•׳"
      subtitle=""
      icon="נ¯"
      functions={STEPS}
      accent="accent"
    />
  )
}
