import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Situated', desc: '׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳׳•׳§׳׳×', principle: '׳™׳•׳“׳¢׳™׳ ׳“׳¨׳ ׳₪׳¢׳•׳׳”', icon: 'נ¯' },
  { name: 'Environment', desc: '׳”׳¡׳‘׳™׳‘׳” ׳—׳׳§ ׳׳”׳§׳•׳’׳ ׳™׳¦׳™׳”', example: '׳׳—׳©׳‘׳•׳ = ׳—׳׳§ ׳׳—׳™׳©׳•׳‘', icon: 'נ' },
  { name: 'Body', desc: '׳”׳’׳•׳£ ׳׳¢׳•׳¨׳‘', role: '׳×׳ ׳•׳¢׳” = ׳—׳©׳™׳‘׳”', icon: 'ג‹' },
  { name: 'Context', desc: '׳”׳§׳©׳¨ ׳§׳•׳‘׳¢', finding: '׳׳•׳×׳• ׳׳™׳׳” ג€” ׳׳©׳׳¢׳•׳× ׳©׳•׳ ׳”', icon: 'נ“' },
  { name: 'Learning', desc: '׳׳׳™׳“׳” ׳׳׳•׳§׳׳×', method: '׳׳׳™׳“׳” ׳‘׳×׳•׳ ׳”׳§׳”׳™׳׳”', icon: 'נ“–' },
]

export default function BrainSituatedCognition() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳׳•׳§׳׳×"
      subtitle="׳—׳©׳™׳‘׳” ׳׳ ׳¨׳§ ׳‘׳¨׳׳©"
      icon="נ¯"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
