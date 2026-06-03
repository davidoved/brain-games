import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Decks', desc: '4 ׳—׳₪׳™׳¡׳•׳× ׳§׳׳₪׳™׳', choice: 'A,B,C,D ג€” ׳‘׳—׳¨', icon: 'נƒ' },
  { name: 'Good', desc: '׳—׳₪׳™׳¡׳•׳× ׳˜׳•׳‘׳•׳×', pattern: 'C,D ג€” ׳¨׳•׳•׳— ׳§׳˜׳, ׳¢׳•׳ ׳© ׳§׳˜׳', icon: 'ג…' },
  { name: 'Bad', desc: '׳—׳₪׳™׳¡׳•׳× ׳¨׳¢׳•׳×', pattern: 'A,B ג€” ׳¨׳•׳•׳— ׳’׳“׳•׳, ׳¢׳•׳ ׳© ׳¢׳ ׳§', icon: 'ג' },
  { name: 'Somatic', desc: '׳¡׳׳ ׳’׳•׳₪׳ ׳™', marker: 'SCR ג€” ׳׳₪׳ ׳™ ׳”׳׳•׳“׳¢׳•׳×', icon: 'ג₪ן¸' },
  { name: 'VMPFC', desc: '׳₪׳’׳™׳¢׳” ׳₪׳¨׳•׳ ׳˜׳׳™׳×', result: '׳‘׳•׳—׳¨׳™׳ ׳¨׳¢ ג€” ׳׳ ׳׳•׳׳“׳™׳', icon: 'נ§ ' },
]

export default function BrainIowaGambling() {
  return (
    <BrainCard
      title="Iowa Gambling Task"
      subtitle="׳׳׳“ ׳׳”׳ ׳–׳§ ׳׳₪׳ ׳™ ׳©׳×׳‘׳™׳"
      icon="נ°"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
