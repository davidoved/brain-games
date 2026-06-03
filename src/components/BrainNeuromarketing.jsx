import BrainCard from './BrainCard'

const TECHNIQUES = [
  { name: 'fMRI', desc: '׳₪׳¢׳™׳׳•׳× ׳׳•׳—׳™׳× ג€” ׳¨׳¦׳•׳ ׳׳׳™׳×׳™?', use: '׳׳•׳¦׳¨׳™׳, ׳₪׳¨׳¡׳•׳׳•׳×', limit: '׳™׳§׳¨, ׳׳ ׳ ׳™׳™׳“', icon: 'נ§²' },
  { name: 'EEG', desc: '׳’׳׳™׳ ג€” ׳¢׳ ׳™׳™׳, ׳¢׳™׳™׳₪׳•׳×', use: '׳׳•׳₪׳˜׳™׳׳™׳–׳¦׳™׳” real-time', limit: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳׳¨׳—׳‘׳™׳× ׳ ׳׳•׳›׳”', icon: 'ד€°ן¸' },
  { name: 'Eye Tracking', desc: '׳׳™׳₪׳” ׳׳¡׳×׳›׳׳™׳ ג€” heatmaps', use: '׳¢׳™׳¦׳•׳‘, ׳׳™׳§׳•׳ ׳₪׳¨׳™׳˜׳™׳', limit: '׳׳ ׳׳¡׳‘׳™׳¨ ׳׳׳”', icon: 'נ‘ן¸' },
  { name: 'GSR', desc: '׳”׳–׳¢׳” ג€” arousal ׳¨׳’׳©׳™', use: '׳×׳’׳•׳‘׳” ׳׳₪׳¨׳¡׳•׳׳×', limit: '׳׳ ׳׳‘׳—׳™׳ ׳¨׳’׳©׳•׳×', icon: 'נ’§' },
  { name: 'Facial Coding', desc: '׳‘׳™׳˜׳•׳™׳™ ׳₪׳ ׳™׳ ג€” 7 ׳¨׳’׳©׳•׳×', use: '׳×׳’׳•׳‘׳” ׳¡׳₪׳•׳ ׳˜׳ ׳™׳×', limit: '׳×׳¨׳‘׳•׳×׳™, ׳׳ ׳׳“׳•׳™׳§', icon: 'נ˜' },
]

export default function BrainNeuromarketing() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳©׳™׳•׳•׳§"
      subtitle="׳׳§׳¨׳•׳ ׳׳× ׳”׳׳•׳— ׳©׳ ׳”׳¦׳¨׳›׳"
      icon="נ›’"
      functions={TECHNIQUES}
      accent="warning"
    />
  )
}
