import BrainCard from './BrainCard'

const TYPES = [
  { name: '׳›׳׳‘ sharp', path: 'A-delta ג€” ׳׳”׳™׳¨, ׳׳׳•׳§׳“', example: '׳©׳™׳₪׳•׳ ׳§׳•׳¦׳', icon: 'ג¡' },
  { name: '׳›׳׳‘ dull', path: 'C-fibers ג€” ׳׳™׳˜׳™, ׳׳₪׳•׳©׳˜', example: '׳›׳׳‘ ׳‘׳˜׳', icon: 'ד€°ן¸' },
  { name: '׳›׳׳‘ ׳¨׳’׳©׳™', path: 'anterior cingulate', example: '׳“׳—׳™׳™׳” ׳—׳‘׳¨׳×׳™׳× = ׳›׳׳‘ ׳₪׳™׳–׳™', icon: 'נ’”' },
  { name: '׳›׳׳‘ ׳₪׳ ׳˜׳•׳', path: '׳§׳•׳¨׳˜׳§׳¡ ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™', example: '׳›׳׳‘ ׳‘׳’׳₪׳” ׳׳¢׳•׳§׳¨׳×', icon: 'נ¦¶' },
]

export default function BrainPainPathway() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳׳™ ׳›׳׳‘"
      subtitle="׳›׳׳‘ ׳₪׳™׳–׳™ ׳•׳¨׳’׳©׳™ ג€” ׳׳•׳×׳• ׳׳•׳—"
      icon="נ©¹"
      functions={TYPES}
      accent="teal"
    />
  )
}
