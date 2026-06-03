import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Sort', desc: '׳׳׳™׳™׳ ׳׳₪׳™ ׳›׳׳', rule: '׳¦׳‘׳¢, ׳¦׳•׳¨׳”, ׳׳¡׳₪׳¨', icon: 'נƒ' },
  { name: 'Shift', desc: '׳©׳™׳ ׳•׳™ ׳›׳׳', cue: '׳₪׳™׳“׳‘׳§ ג€” ׳׳¢׳‘׳¨', icon: 'נ”„' },
  { name: 'Perseveration', desc: '׳”׳׳©׳ ׳‘׳›׳׳ ׳™׳©׳', error: 'PE ג€” ׳׳“׳“ ׳׳¨׳›׳–׳™', icon: 'ג' },
  { name: 'Prefrontal', desc: 'PFC, ACC', role: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', icon: 'נ§ ' },
  { name: 'Frontal', desc: '׳₪׳’׳™׳¢׳” ׳₪׳¨׳•׳ ׳˜׳׳™׳×', result: '׳§׳•׳©׳™ ׳‘׳©׳™׳ ׳•׳™', icon: 'ג ן¸' },
]

export default function BrainWisconsinCard() {
  return (
    <BrainCard
      title="Wisconsin Card Sorting"
      subtitle="׳׳׳™׳™׳ ׳•׳׳©׳ ׳•׳× ׳›׳׳"
      icon="נƒ"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
