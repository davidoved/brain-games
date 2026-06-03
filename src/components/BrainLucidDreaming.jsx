import BrainCard from './BrainCard'

const TECHNIQUES = [
  { name: '׳‘׳“׳™׳§׳× ׳׳¦׳™׳׳•׳×', desc: '׳©׳׳ ׳׳× ׳¢׳¦׳׳ "׳”׳׳ ׳׳ ׳™ ׳—׳•׳׳?" ׳›׳ ׳›׳׳” ׳©׳¢׳•׳×', icon: 'ג‹' },
  { name: '׳™׳•׳׳ ׳—׳׳•׳׳•׳×', desc: '׳¨׳©׳•׳ ׳׳× ׳”׳—׳׳•׳׳•׳× ׳׳™׳“ ׳¢׳ ׳”׳”׳§׳™׳¥', icon: 'נ““' },
  { name: 'MILD', desc: '׳—׳–׳•׳¨ ׳¢׳ ׳›׳•׳•׳ ׳” ׳׳”׳™׳•׳× ׳׳•׳“׳¢ ׳‘׳–׳׳ ׳—׳׳•׳', icon: 'נ§˜' },
  { name: 'WBTB', desc: '׳”׳×׳¢׳•׳¨׳¨ ׳׳—׳¨׳™ 5-6 ׳©׳¢׳•׳×, ׳©׳‘ ׳׳™׳©׳•׳ ׳¢׳ ׳׳•׳“׳¢׳•׳×', icon: 'ג°' },
]

export default function BrainLucidDreaming() {
  return (
    <BrainCard
      title="׳—׳׳™׳׳” ׳׳•׳“׳¢׳×"
      subtitle="׳×׳¨׳’׳™׳׳™׳ ׳׳©׳׳™׳˜׳” ׳‘׳—׳׳•׳׳•׳×"
      icon="נ™"
      functions={TECHNIQUES}
      accent="coral"
    />
  )
}
