import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳׳׳™׳“׳” ׳•׳–׳™׳›׳¨׳•׳', where: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳§׳׳™׳₪׳”', desc: 'LTP ג€” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳¡׳•׳×', icon: 'נ“' },
  { name: '׳§׳©׳‘', where: 'parietal, frontal', desc: '׳׳׳§׳“ ׳×׳©׳•׳׳× ׳׳‘', icon: 'נ‘ן¸' },
  { name: '׳×׳ ׳•׳¢׳”', where: 'basal ganglia, NMJ', desc: '׳©׳׳™׳˜׳” ׳‘׳×׳ ׳•׳¢׳” ׳¨׳¦׳•׳ ׳™׳×', icon: 'נƒ' },
  { name: 'REM ׳©׳™׳ ׳”', where: 'pons', desc: '׳׳₪׳¢׳™׳ ׳—׳׳•׳׳•׳×', icon: 'נ˜´' },
]

export default function BrainAcetylcholine() {
  return (
    <BrainCard
      title="׳׳¦׳˜׳™׳׳›׳•׳׳™׳"
      subtitle="׳”׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳©׳ ׳”׳׳׳™׳“׳”"
      icon="ג¡"
      functions={FUNCTIONS}
      accent="success"
      detailKey="where"
    />
  )
}
