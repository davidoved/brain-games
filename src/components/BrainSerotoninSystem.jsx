import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳׳¦׳‘ ׳¨׳•׳—', desc: '׳“׳™׳›׳׳•׳ = ׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳ ׳׳•׳', drug: 'SSRI ׳׳¢׳›׳‘ ׳¡׳₪׳™׳’׳” ׳—׳•׳–׳¨׳×', icon: 'נ˜' },
  { name: '׳©׳™׳ ׳”', desc: '׳׳•׳¡׳“׳¨ REM ׳•-NREM', drug: '׳˜׳¨׳™׳₪׳˜׳•׳₪׳, 5-HTP', icon: 'נ˜´' },
  { name: '׳×׳™׳׳‘׳•׳', desc: '׳׳¢׳›׳‘ ׳¨׳¢׳‘', drug: '׳₪׳ ׳₪׳׳•׳¨׳׳™׳', icon: 'נ½ן¸' },
  { name: '׳›׳׳‘', desc: '׳׳¢׳›׳‘ ׳›׳׳‘ ׳‘׳׳•׳— ׳”׳©׳“׳¨׳™', drug: '׳˜׳¨׳™׳₪׳˜׳ ׳™׳ (׳׳™׳’׳¨׳ ׳”)', icon: 'נ©¹' },
  { name: '׳‘׳—׳™׳׳”', desc: '׳׳¨׳›׳– ׳‘׳—׳™׳׳” ׳‘׳׳•׳— ׳”׳©׳“׳¨׳™', drug: '׳׳•׳ ׳“ansetron', icon: 'נ₪¢' },
]

export default function BrainSerotoninSystem() {
  return (
    <BrainCard
      title="׳¡׳¨׳•׳˜׳•׳ ׳™׳"
      subtitle="90% ׳‘׳׳¢׳™׳™׳, 10% ׳‘׳׳•׳—"
      icon="נ"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
