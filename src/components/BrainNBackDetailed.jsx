import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Rule', desc: '׳ ׳•׳›׳—׳™ = N ׳׳—׳•׳¨׳”', example: '2-back: X = X ׳׳₪׳ ׳™ 2', icon: 'נ”¢' },
  { name: 'Load', desc: '׳¢׳•׳׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', levels: '1-back ג†’ 3-back', icon: 'נ“' },
  { name: 'DLPFC', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™ ׳¦׳“׳“׳™', role: '׳¢׳“׳›׳•׳ + ׳׳ ׳™׳₪׳•׳׳¦׳™׳”', icon: 'נ§ ' },
  { name: 'Training', desc: '׳׳™׳׳•׳ N-Back', result: '׳—׳™׳–׳•׳§ WM, ׳’׳׳™׳©׳•׳×', icon: 'נ¯' },
  { name: 'Jaeggi', desc: '׳׳—׳§׳¨ Jaeggi 2008', finding: '׳׳™׳׳•׳ ג†’ IQ ׳¢׳•׳׳”', icon: 'נ“ˆ' },
]

export default function BrainNBackDetailed() {
  return (
    <BrainCard
      title="N-Back ׳׳₪׳•׳¨׳˜"
      subtitle="׳”׳׳©׳™׳׳” ׳©׳׳©׳ ׳” ׳׳× ׳”-IQ"
      icon="נ”¢"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
