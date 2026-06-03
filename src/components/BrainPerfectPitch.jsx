import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Ability', desc: '׳׳–׳”׳•׳× ׳¦׳׳™׳ ׳׳׳ ׳”׳×׳™׳™׳—׳¡׳•׳×', example: 'A4 = 440Hz ג€” ׳׳™׳“', icon: 'נµ' },
  { name: 'Prevalence', desc: '׳ ׳“׳™׳¨', rate: '1/10,000', icon: 'נ’' },
  { name: 'Critical', desc: '׳×׳§׳•׳₪׳” ׳§׳¨׳™׳˜׳™׳×', age: '׳׳₪׳ ׳™ ׳’׳™׳ 6', icon: 'נ§’' },
  { name: 'Left', desc: '׳™׳×׳¨׳•׳ ׳‘׳—׳¦׳™׳™׳× ׳”׳©׳׳׳׳™׳×', finding: 'planum temporale ׳’׳“׳•׳ ׳™׳•׳×׳¨', icon: 'נ§ ' },
  { name: 'Tone', desc: '׳©׳₪׳” ׳˜׳•׳ ׳׳™׳×', advantage: '׳׳“׳‘׳¨׳™׳ ׳׳ ׳“׳¨׳™׳ ׳™׳×/׳•׳™׳™׳˜׳ ׳׳׳™׳×', icon: 'נ—£ן¸' },
]

export default function BrainPerfectPitch() {
  return (
    <BrainCard
      title="׳©׳׳™׳¢׳” ׳׳•׳—׳׳˜׳×"
      subtitle="׳׳“׳¢׳× ׳׳× ׳”׳×׳• ׳׳™׳“"
      icon="נµ"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
