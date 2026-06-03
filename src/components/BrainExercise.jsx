import BrainCard from './BrainCard'

const EXERCISES = [
  { name: 'Aerobic', benefit: '׳–׳¨׳™׳׳× ׳“׳, BDNF', duration: '150 ׳“׳§׳•׳×/׳©׳‘׳•׳¢', examples: '׳¨׳™׳¦׳”, ׳©׳—׳™׳™׳”, ׳׳•׳₪׳ ׳™׳™׳', icon: 'נƒ' },
  { name: 'Strength', benefit: 'IGF-1, ׳”׳•׳¨׳׳•׳ ׳™׳', duration: '2-3 ׳₪׳¢׳׳™׳/׳©׳‘׳•׳¢', examples: '׳׳©׳§׳•׳׳•׳×, ׳”׳×׳ ׳’׳“׳•׳×', icon: 'נ’×' },
  { name: 'HIIT', benefit: 'BDNF, ׳–׳¨׳™׳׳× ׳“׳', duration: '20-30 ׳“׳§׳•׳×', examples: '׳¡׳₪׳¨׳™׳ ׳˜׳™׳, ׳₪׳¢׳™׳׳•׳× ׳׳™׳ ׳˜׳ ׳¡׳™׳‘׳™׳×', icon: 'ג¡' },
  { name: 'Yoga', benefit: '׳¨׳’׳™׳¢׳”, ׳§׳©׳‘', duration: '׳©׳‘׳•׳¢׳™׳×', examples: '׳₪׳•׳–׳•׳×, ׳ ׳©׳™׳׳”', icon: 'נ§˜' },
  { name: 'Meditation', benefit: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳-׳׳¦׳—׳™', duration: '10-20 ׳“׳§׳•׳×/׳™׳•׳', examples: '׳׳™׳™׳ ׳“׳₪׳•׳׳ ׳¡, ׳¨׳™׳›׳•׳–', icon: 'נ§ ' },
  { name: 'Learning', benefit: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', duration: '׳™׳•׳׳™', examples: '׳©׳₪׳” ׳—׳“׳©׳”, ׳›׳׳™ ׳ ׳’׳™׳ ׳”', icon: 'נ“' },
  { name: 'Social', benefit: '׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©', duration: '׳§׳‘׳•׳¢', examples: '׳—׳‘׳¨׳”, ׳©׳™׳—׳•׳×', icon: 'נ‘¥' },
  { name: 'Sleep', benefit: '׳ ׳™׳§׳•׳™ ׳’׳׳™׳׳₪׳˜׳™', duration: '7-9 ׳©׳¢׳•׳×/׳׳™׳׳”', examples: '׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”', icon: 'נ˜´' },
  { name: 'Stretching', benefit: '׳–׳¨׳™׳׳× ׳“׳', duration: '׳™׳•׳׳™', examples: '׳׳×׳™׳—׳•׳×, ׳₪׳™׳׳׳˜׳™׳¡', icon: 'נ₪¸' },
  { name: 'Dance', benefit: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”, ׳–׳™׳›׳¨׳•׳', duration: '׳©׳‘׳•׳¢׳™׳×', examples: '׳¨׳™׳§׳•׳“, ׳×׳ ׳•׳¢׳”', icon: 'נ’ƒ' },
  { name: 'Puzzles', benefit: '׳§׳•׳’׳ ׳™׳¦׳™׳”', duration: '׳™׳•׳׳™', examples: '׳¡׳•׳“׳•׳§׳•, ׳§׳¨׳•׳¡׳•׳•׳¨׳“', icon: 'נ§©' },
  { name: 'Reading', benefit: '׳©׳₪׳”, ׳“׳׳™׳•׳', duration: '׳™׳•׳׳™', examples: '׳¡׳₪׳¨׳™׳, ׳׳׳׳¨׳™׳', icon: 'נ“–' },
  { name: 'Music', benefit: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”, ׳¨׳’׳©', duration: '׳©׳‘׳•׳¢׳™׳×', examples: '׳ ׳’׳™׳ ׳”, ׳”׳׳–׳ ׳”', icon: 'נµ' },
  { name: 'Nature', benefit: '׳¨׳’׳™׳¢׳”, ׳§׳©׳‘', duration: '׳©׳‘׳•׳¢׳™׳×', examples: '׳˜׳™׳•׳׳™׳, ׳’׳™׳ ׳”', icon: 'נ²' },
  { name: 'Brain Training', benefit: '׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘', duration: '׳™׳•׳׳™', examples: '׳׳©׳—׳§׳™ ׳׳•׳—', icon: 'נ®' },
]

export default function BrainExercise() {
  return (
    <BrainCard
      title="׳׳™׳׳•׳ ׳׳׳•׳—"
      subtitle="׳₪׳¢׳™׳׳•׳× ׳₪׳™׳–׳™׳× ׳•׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×"
      icon="נƒ"
      functions={EXERCISES}
      accent="warning"
    />
  )
}
