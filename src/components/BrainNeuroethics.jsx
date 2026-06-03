import BrainCard from './BrainCard'

const DILEMMAS = [
  { name: 'Enhancement', desc: '׳”׳׳ ׳׳”׳©׳×׳₪׳¨ ׳׳¢׳‘׳¨ ׳"׳ ׳•׳¨׳׳׳™"?', issue: '׳—׳•׳¡׳¨ ׳©׳•׳•׳™׳•׳ ג€” ׳׳™ ׳™׳›׳•׳?', icon: 'ג¡' },
  { name: 'Free Will', desc: '׳׳ ׳”׳׳•׳— ׳§׳‘׳•׳¢ ג€” ׳”׳׳ ׳‘׳—׳™׳¨׳” ׳—׳•׳₪׳©׳™׳×?', issue: '׳׳—׳¨׳™׳•׳× ׳׳©׳₪׳˜׳™׳×', icon: 'נ”—' },
  { name: 'Privacy', desc: 'fMRI ׳™׳›׳•׳ ׳׳§׳¨׳•׳ ׳׳—׳©׳‘׳•׳×?', issue: '׳׳—׳©׳‘׳•׳× ׳₪׳¨׳˜׳™׳•׳×?', icon: 'נ”’' },
  { name: 'Identity', desc: '׳©׳™׳ ׳•׳™ ׳׳•׳— = ׳©׳™׳ ׳•׳™ ׳׳™׳©׳™׳•׳×?', issue: '׳׳™ ׳׳ ׳™ ׳׳—׳¨׳™ ׳©׳™׳ ׳•׳™?', icon: 'נ§ ' },
  { name: 'Consent', desc: '׳—׳•׳׳™ ׳ ׳₪׳© ג€” ׳”׳׳ ׳™׳›׳•׳׳™׳ ׳׳”׳¡׳›׳™׳?', issue: '׳׳•׳˜׳•׳ ׳•׳׳™׳” ׳׳•׳’׳‘׳׳×', icon: 'גן¸' },
]

export default function BrainNeuroethics() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”"
      subtitle="׳“׳™׳׳׳•׳× ׳׳×׳™׳•׳× ׳‘׳׳“׳¢ ׳”׳׳•׳—"
      icon="ג–ן¸"
      functions={DILEMMAS}
      accent="teal"
    />
  )
}
