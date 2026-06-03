import BrainCard from './BrainCard'

const THEORIES = [
  { name: '׳׳—׳¡׳•׳ ׳›׳₪׳•׳', desc: '׳”׳–׳™׳›׳¨׳•׳ ׳ ׳©׳׳¨ ׳₪׳¢׳׳™׳™׳ ג€” ׳׳•׳—׳¨׳– ׳›"׳™׳©׳"', likelihood: '׳ ׳₪׳•׳¥' },
  { name: '׳₪׳¨׳¡׳•׳ ׳—׳׳§׳™', desc: '׳—׳׳§ ׳׳”׳¡׳¦׳ ׳” ׳׳•׳›׳¨ ג€” ׳”׳׳•׳— ׳׳׳׳ ׳׳× ׳”׳©׳׳¨', likelihood: '׳ ׳₪׳•׳¥' },
  { name: '׳”׳׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™', desc: '׳׳¢׳’׳ ׳—׳©׳׳׳™ ׳–׳׳ ׳™ ׳‘׳§׳׳™׳₪׳” ׳”׳¨׳§׳×׳™׳×', likelihood: '׳ ׳“׳™׳¨' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳©׳’׳•׳™', desc: '׳“׳•׳׳” ׳׳׳©׳”׳• ׳׳”׳¢׳‘׳¨ ג€” ׳׳ ׳‘׳“׳™׳•׳§ ׳׳•׳×׳• ׳“׳‘׳¨', likelihood: '׳ ׳₪׳•׳¥' },
]

export default function BrainDejaVu() {
  return (
    <BrainCard
      title="׳“׳–׳³׳” ׳•׳•"
      subtitle="׳×׳—׳•׳©׳” ׳©׳›׳‘׳¨ ׳”׳™׳™׳×׳™ ׳₪׳”"
      icon="נ”„"
      functions={THEORIES}
      accent="coral"
    />
  )
}
