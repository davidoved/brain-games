import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳׳•׳–׳ ׳×׳™׳›׳•׳ ׳”', what: '׳¢׳¦׳ ׳©׳ ג†’ ׳¢׳¦׳‘ ׳”׳©׳׳™׳¢׳”', icon: 'נ‘‚' },
  { name: 'cochlear nucleus', what: '׳¢׳™׳‘׳•׳“ ׳¨׳׳©׳•׳ ׳©׳ ׳¦׳׳™׳', icon: 'נ”' },
  { name: 'superior olive', what: '׳׳™׳×׳•׳¨ ׳׳§׳•׳¨ ׳”׳¦׳׳™׳ ׳‘׳׳¨׳—׳‘', icon: 'נ“' },
  { name: 'inferior colliculus', what: '׳׳™׳§׳•׳“ ׳•׳¡׳™׳ ׳•׳ ׳¦׳׳™׳׳™׳', icon: 'נ¯' },
  { name: 'MGN', what: '׳×׳׳׳•׳¡ ׳©׳׳™׳¢׳×׳™', icon: 'נ‰' },
  { name: 'A1', what: '׳§׳׳™׳₪׳” ׳©׳׳™׳¢׳×׳™׳× ׳¨׳׳©׳™׳×', icon: 'נµ' },
]

export default function BrainAuditoryPathway() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳©׳׳™׳¢׳”"
      subtitle="׳׳”׳׳•׳–׳ ׳׳§׳׳™׳₪׳”"
      icon="נ‘‚"
      functions={STAGES}
      accent="coral"
    />
  )
}
