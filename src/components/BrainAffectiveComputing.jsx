import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Affective', desc: '׳׳—׳©׳•׳‘ ׳¨׳’׳©׳™', goal: '׳׳›׳•׳ ׳•׳× ׳©׳׳–׳”׳•׳× ׳¨׳’׳©׳•׳×', icon: 'נ₪–' },
  { name: 'Picard', desc: 'Rosalind Picard MIT', founding: 'Affective Computing 1997', icon: 'נ‘©ג€נ”¬' },
  { name: 'Sensors', desc: '׳—׳™׳™׳©׳ ׳™׳', signals: 'HR, GSR, face, voice', icon: 'נ“¡' },
  { name: 'EmotionAI', desc: 'AI ׳¨׳’׳©׳™', use: 'bots, cars, health', icon: 'נ’»' },
  { name: 'Ethics', desc: '׳׳×׳™׳§׳”', concern: '׳₪׳¨׳˜׳™׳•׳× ׳¨׳’׳©׳™׳×', icon: 'ג–ן¸' },
]

export default function BrainAffectiveComputing() {
  return (
    <BrainCard
      title="׳׳—׳©׳•׳‘ ׳¨׳’׳©׳™"
      subtitle="׳›׳©׳׳›׳•׳ ׳•׳× ׳׳‘׳™׳ ׳•׳× ׳¨׳’׳©׳•׳×"
      icon="נ₪–"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
