import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Future', desc: '׳“׳׳™׳•׳ ׳”׳¢׳×׳™׳“', mechanism: 'constructive episodic', icon: 'נ”®' },
  { name: 'Simulation', desc: '׳¡׳™׳׳•׳׳¦׳™׳” ׳׳ ׳˜׳׳™׳×', use: '׳×׳›׳ ׳•׳, ׳”׳—׳׳˜׳•׳×', icon: 'נ§©' },
  { name: 'Hippocampus', desc: '׳׳•׳×׳• ׳׳ ׳’׳ ׳•׳', finding: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳¢׳‘׳¨ + ׳¢׳×׳™׳“', icon: 'נ§ ' },
  { name: 'Aging', desc: '׳™׳¨׳™׳“׳” ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨', effect: '׳₪׳—׳˜׳× ׳₪׳¨׳˜׳™׳', icon: 'נ‘´' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳', finding: '׳¢׳×׳™׳“ ׳׳•׳₪׳—׳×, ׳›׳׳׳™', icon: 'ג ן¸' },
]

export default function BrainEpisodicFuture() {
  return (
    <BrainCard
      title="Episodic Future Thinking"
      subtitle="׳׳“׳׳™׳™׳ ׳׳× ׳”׳׳—׳¨"
      icon="נ”®"
      functions={ASPECTS}
      accent="success"
    />
  )
}
