import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'State', desc: '׳”׳™׳₪׳ ׳’׳•׳’׳™׳”', definition: '׳׳¢׳‘׳¨ ׳¢׳¨ ג†’ ׳©׳™׳ ׳”', icon: 'נ™' },
  { name: 'Hallucinations', desc: '׳”׳–׳™׳•׳×', type: '׳—׳–׳•׳×׳™׳•׳×, ׳©׳׳™׳¢׳×׳™׳•׳×, ׳׳™׳©׳•׳©', icon: 'נ‘ן¸' },
  { name: 'Myoclonic', desc: '׳”׳×׳›׳•׳•׳¦׳•׳™׳•׳×', example: ' jerk ג€” ׳ ׳₪׳™׳׳”', icon: 'ג¡' },
  { name: 'Creativity', desc: '׳™׳¦׳™׳¨׳×׳™׳•׳×', use: '׳§׳•׳׳§׳˜, ׳“׳׳׳™', icon: 'נ¨' },
  { name: 'REM', desc: '׳“׳׳™׳•׳ ׳-REM', similarity: 'EEG ג€” theta, alpha', icon: 'נ§ ' },
]

export default function BrainHypnagogia() {
  return (
    <BrainCard
      title="׳”׳™׳₪׳ ׳’׳•׳’׳™׳”"
      subtitle="׳”׳׳¢׳‘׳¨ ׳‘׳™׳ ׳¢׳¨ ׳׳©׳™׳ ׳”"
      icon="נ™"
      functions={ASPECTS}
      accent="success"
    />
  )
}
