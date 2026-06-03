import BrainCard from './BrainCard'

const CONCERNS = [
  { name: 'Bias', desc: 'AI ׳׳•׳׳“ ׳“׳¢׳•׳× ׳§׳“׳•׳׳•׳×', risk: '׳”׳₪׳׳™׳” ג€” ׳’׳–׳¢, ׳׳’׳“׳¨', icon: 'ג ן¸' },
  { name: 'Privacy', desc: '׳ ׳×׳•׳ ׳™ ׳׳•׳— ג€” ׳¨׳’׳™׳©׳™׳ ׳‘׳׳™׳•׳—׳“', risk: '׳₪׳¨׳¦׳” ג€” ׳׳—׳©׳‘׳•׳× ׳—׳©׳•׳₪׳•׳×', icon: 'נ”’' },
  { name: 'Autonomy', desc: '׳”׳׳ AI ׳׳—׳׳™׳˜ ׳¢׳׳™?', risk: '׳₪׳˜׳¨׳ ׳׳™׳–׳ ג€” ׳‘׳׳™ ׳”׳¡׳›׳׳”', icon: 'נ₪–' },
  { name: 'Explainability', desc: '׳׳׳” ׳”׳—׳׳™׳˜ ׳›׳? ג€” black box', risk: '׳׳™׳ ׳”׳‘׳ ׳” ג€” ׳׳™׳ ׳׳׳•׳', icon: 'נ“¦' },
  { name: 'Replacement', desc: 'AI ׳׳—׳׳™׳£ ׳׳ ׳©׳™ ׳׳§׳¦׳•׳¢?', risk: '׳׳•׳‘׳“׳ ׳׳’׳¢ ׳׳ ׳•׳©׳™', icon: 'נ”„' },
]

export default function BrainAIEthics() {
  return (
    <BrainCard
      title="AI ׳•׳׳•׳—"
      subtitle="׳׳×׳™׳§׳”, ׳₪׳¨׳˜׳™׳•׳×, ׳׳•׳˜׳•׳ ׳•׳׳™׳”"
      icon="נ₪–"
      functions={CONCERNS}
      accent="coral"
    />
  )
}
