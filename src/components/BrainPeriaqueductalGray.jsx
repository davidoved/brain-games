import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Pain Modulation', desc: '׳‘׳§׳¨׳× ׳›׳׳‘ ג€” descending', role: '"gate control" ג€” opioids released', icon: 'נ›¡ן¸' },
  { name: 'Defense', desc: '׳”׳’׳ ׳” ג€” fight or flight', role: 'freezing, flight, fight circuits', icon: 'נ÷' },
  { name: 'Vocalization', desc: '׳§׳•׳׳•׳× ג€” calling', role: 'periaqueductal vocal patterning', icon: 'נ“¢' },
  { name: 'Maternal', desc: '׳׳™׳׳”׳•׳× ג€” caregiving', role: 'maternal defense ג€” offspring protection', icon: 'נ₪±' },
  { name: 'Analgesia', desc: '׳”׳₪׳—׳×׳× ׳›׳׳‘ ג€” stress-induced', role: 'SIA ג€” survive injury', icon: 'נ’' },
]

export default function BrainPeriaqueductalGray() {
  return (
    <BrainCard
      title="׳”׳—׳•׳׳¨׳” ׳”׳׳₪׳•׳¨׳” ׳׳¡׳‘׳™׳‘ ׳׳¦׳™׳ ׳•׳¨"
      subtitle="PAG ג€” ׳׳¨׳›׳– ׳›׳׳‘, ׳”׳’׳ ׳” ׳•׳©׳¨׳™׳“׳”."
      icon="נ©¶"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
