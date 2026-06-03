import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: '׳”׳–׳ ׳—׳× ׳׳—׳¦׳™׳× ׳”׳׳¨׳—׳‘', side: '׳‘׳“׳¨׳ ׳›׳׳ ׳©׳׳׳', icon: 'נ¯' },
  { name: 'Right', desc: '׳₪׳’׳™׳¢׳” ׳‘׳—׳¦׳™׳™׳× ׳”׳™׳׳™׳', cause: '90% ג€” ׳׳ ׳•׳¡׳•׳’׳ ׳•׳–׳™׳”', icon: 'נ§ ' },
  { name: 'Drawing', desc: '׳¦׳™׳•׳¨ ׳—׳¦׳™', example: '׳©׳¢׳•׳ ג€” ׳¨׳§ ׳¦׳“ ׳™׳׳™׳', icon: 'נ¨' },
  { name: 'Extinction', desc: '׳׳§׳¡׳˜׳™׳ ׳§׳¦׳™׳”', test: '׳©׳ ׳™ ׳’׳™׳¨׳•׳™׳™׳ ג€” ׳׳ ׳׳¨׳’׳™׳© ׳©׳׳׳', icon: 'נ‘ן¸' },
  { name: 'Parietal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™ ׳™׳׳ ׳™', role: '׳§׳©׳‘ ׳׳¨׳—׳‘׳™', icon: 'ג¡' },
]

export default function BrainHemineglect() {
  return (
    <BrainCard
      title="׳”׳׳™׳ ׳’׳ ׳׳§׳˜"
      subtitle="׳”׳¦׳“ ׳”׳©׳׳׳׳™ ׳׳ ׳§׳™׳™׳"
      icon="נ¯"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
