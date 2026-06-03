import BrainCard from './BrainCard'

const ISSUES = [
  { name: ' Responsibility', desc: 'fMRI ׳׳•׳›׳™׳— ׳—׳•׳¡׳¨ ׳©׳׳™׳˜׳”?', use: '׳”׳’׳ ׳” ג€” ׳׳ ׳׳©׳', risk: 'over-reliance on scans', icon: 'ג–ן¸' },
  { name: 'Lie Detection', desc: 'fMRI ׳™׳›׳•׳ ׳׳–׳”׳•׳× ׳©׳§׳¨?', use: '׳—׳§׳™׳¨׳•׳× ׳׳©׳₪׳˜׳™׳•׳×', risk: 'false positives ג€” ׳׳ ׳׳“׳•׳™׳§', icon: 'נ”' },
  { name: 'Pain Assessment', desc: '׳׳“׳™׳“׳× ׳›׳׳‘ ׳׳•׳‘׳™׳™׳§׳˜׳™׳‘׳™׳×?', use: '׳₪׳™׳¦׳•׳™׳™׳ ג€” ׳ ׳–׳§ ׳’׳•׳£', risk: '׳›׳׳‘ subjective ג€” ׳׳ ׳ ׳™׳×׳ ׳׳׳“׳™׳“׳”', icon: 'נ©¹' },
  { name: 'Competence', desc: '׳”׳׳ ׳׳¡׳•׳’׳ ׳׳”׳¢׳™׳“?', use: '׳¢׳“׳•׳™׳•׳× ׳‘׳‘׳™׳× ׳׳©׳₪׳˜', risk: 'bias ג€” ׳׳•׳׳—׳™׳ ׳©׳•׳ ׳™׳', icon: 'נ‘₪' },
  { name: 'Sentencing', desc: '׳׳•׳— "׳¨׳¢" = ׳¢׳•׳ ׳© ׳§׳?', use: '׳”׳₪׳—׳×׳× ׳¢׳•׳ ׳©', risk: 'determinism ג€” ׳׳™׳ ׳‘׳—׳™׳¨׳”', icon: 'נ“‰' },
]

export default function BrainNeurolaw() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳׳©׳₪׳˜"
      subtitle="׳׳•׳— ׳‘׳‘׳™׳× ׳”׳׳©׳₪׳˜"
      icon="ג–ן¸"
      functions={ISSUES}
      accent="accent"
    />
  )
}
