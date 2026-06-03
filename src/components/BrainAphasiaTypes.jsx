import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Broca', problem: '׳™׳™׳¦׳•׳¨ ׳“׳™׳‘׳•׳¨', symptom: '׳׳‘׳™׳ ׳”׳›׳, ׳׳“׳‘׳¨ ׳‘׳§׳•׳©׳™', example: '׳... ׳¨... ׳¦... ׳”...', color: '#ef4444' },
  { name: 'Wernicke', problem: '׳”׳‘׳ ׳× ׳©׳₪׳”', symptom: '׳׳“׳‘׳¨ ׳©׳•׳˜׳£ ׳׳ ׳—׳¡׳¨ ׳׳©׳׳¢׳•׳×', example: '׳”׳©׳•׳׳—׳ ׳¨׳¥ ׳׳”׳¨ ׳‘׳׳•׳–׳', color: '#f59e0b' },
  { name: 'Global', problem: '׳”׳›׳', symptom: '׳׳•׳’׳‘׳ ׳׳׳•׳“ ׳‘׳“׳™׳‘׳•׳¨ ׳•׳”׳‘׳ ׳”', example: '...', color: '#a855f7' },
  { name: 'Anomic', problem: '׳׳¦׳™׳׳× ׳׳™׳׳™׳', symptom: '׳™׳•׳“׳¢ ׳׳” ׳¨׳•׳¦׳” ׳׳ ׳׳ ׳׳•׳¦׳ ׳׳™׳׳”', example: '׳”׳“׳‘׳¨ ׳”׳–׳” ׳©...', color: '#2ec4b6' },
  { name: 'Conduction', problem: '׳—׳–׳¨׳” ׳¢׳ ׳׳™׳׳™׳', symptom: '׳§׳•׳©׳™ ׳׳—׳–׳•׳¨ ׳¢׳ ׳׳” ׳©׳©׳׳¢', example: '׳׳... ׳׳ ׳׳¦׳׳™׳—', color: '#10b981' },
]

export default function BrainAphasiaTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳׳₪׳׳–׳™׳”"
      subtitle="׳₪׳’׳™׳¢׳” ׳‘׳©׳₪׳” ׳׳׳—׳¨ ׳©׳‘׳¥"
      icon="נ—£ן¸"
      functions={TYPES}
      accent="accent"
    />
  )
}
