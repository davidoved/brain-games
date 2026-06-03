import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Narcolepsy', desc: '׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”', symptom: '׳×׳§׳™׳₪׳•׳× ׳©׳™׳ ׳” ׳₪׳×׳׳•׳׳™׳•׳×', icon: 'נ’₪' },
  { name: 'Hypocretin', desc: '׳”׳™׳₪׳•׳§׳¨׳˜׳™׳', role: 'Wake-promoting peptide', icon: 'נ§¬' },
  { name: 'Orexin', desc: '׳׳•׳¨׳§׳¡׳™׳', same: '׳׳•׳×׳• ׳“׳‘׳¨ ג€” hypocretin/orexin', icon: 'ג¡' },
  { name: 'Cataplexy', desc: '׳§׳˜׳₪׳׳§׳¡׳™׳”', trigger: '׳¨׳’׳© ׳—׳–׳§ ג†’ ׳׳™׳‘׳•׳“ ׳˜onus', icon: 'נ˜‚' },
  { name: 'REM', desc: 'REM intrusions', finding: 'REM ׳‘׳׳”׳׳ ׳”׳™׳•׳', icon: 'נ§ ' },
]

export default function BrainNarcolepsy() {
  return (
    <BrainCard
      title="׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”"
      subtitle="׳›׳©׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳”׳™׳©׳׳¨ ׳¢׳¨"
      icon="נ’₪"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
