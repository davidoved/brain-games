import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳—׳–׳•׳ ׳¢׳¦׳׳™', desc: '׳‘׳•׳ ׳” ׳×׳׳•׳ ׳” ׳©׳ "׳׳™ ׳׳ ׳™"', icon: 'נ×' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳¢׳×׳™׳“׳™', desc: '׳“׳׳™׳•׳ ׳¡׳¦׳ ׳•׳× ׳¢׳×׳™׳“׳™׳•׳×', icon: 'נ”®' },
  { name: '׳×׳™׳׳•׳¨׳™׳” ׳©׳ ׳×׳•׳“׳¢׳”', desc: '׳׳‘׳™׳ ׳׳” ׳׳—׳¨׳™׳ ׳—׳•׳©׳‘׳™׳', icon: 'נ§ ' },
  { name: '׳¡׳™׳₪׳•׳¨ ׳¢׳¦׳׳™', desc: '׳׳—׳‘׳¨ ׳׳× ׳”׳¢׳‘׳¨ ׳׳”׳•׳•׳”', icon: 'נ“–' },
  { name: '׳™׳¦׳™׳¨׳×׳™׳•׳×', desc: '׳§׳©׳¨׳™׳ ׳¨׳—׳•׳§׳™׳ ׳‘׳™׳ ׳¨׳¢׳™׳•׳ ׳•׳×', icon: 'נ’¡' },
]

export default function BrainDefaultModeFunctions() {
  return (
    <BrainCard
      title="׳×׳₪׳§׳•׳“׳™ DMN"
      subtitle="׳¨׳©׳× ׳׳¦׳‘ ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳ ג€” ׳”׳׳•׳— ׳‘׳©׳§׳˜"
      icon="נ™"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
