import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Sensory Memory', duration: '0.25-3 ׳©׳ ׳™׳•׳×', capacity: '׳’׳“׳•׳', example: '׳׳—׳¨׳™ ׳×׳׳•׳ ׳” ׳ ׳¢׳׳׳×', icon: 'נ‘ן¸' },
  { name: 'Short-Term', duration: '15-30 ׳©׳ ׳™׳•׳×', capacity: '7ֲ±2 ׳₪׳¨׳™׳˜׳™׳', example: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨ ׳˜׳׳₪׳•׳', icon: 'נ§ ' },
  { name: 'Working Memory', duration: '׳¢׳“ ׳“׳§׳•׳×', capacity: '4-5 chunks', example: '׳—׳™׳©׳•׳‘ ׳‘׳¨׳׳©', icon: 'ג¡' },
  { name: 'Long-Term', duration: '׳©׳ ׳™׳-׳¢׳“ ׳—׳™׳™׳', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳–׳™׳›׳¨׳•׳ ׳™׳׳“׳•׳×', icon: 'נ“' },
  { name: 'Episodic', duration: '׳׳™׳¨׳•׳¢׳™׳ ׳¡׳₪׳¦׳™׳₪׳™׳™׳', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳™׳•׳ ׳”׳—׳×׳•׳ ׳” ׳©׳׳', icon: 'נ¬' },
  { name: 'Semantic', duration: '׳¢׳•׳‘׳“׳•׳× ׳•׳™׳“׳¢', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳‘׳™׳¨׳× ׳¦׳¨׳₪׳×', icon: 'נ“–' },
  { name: 'Procedural', duration: '׳׳™׳•׳׳ ׳•׳™׳•׳×', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳¨׳›׳™׳‘׳” ׳¢׳ ׳׳•׳₪׳ ׳™׳™׳', icon: 'נ´' },
  { name: 'Explicit', duration: '׳׳•׳“׳¢', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳׳” ׳׳׳“׳× ׳‘׳‘׳™׳× ׳¡׳₪׳¨', icon: 'נ“' },
  { name: 'Implicit', duration: '׳׳ ׳׳•׳“׳¢', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳”׳¨׳’׳׳™׳, ׳¨׳₪׳׳§׳¡׳™׳', icon: 'נ”„' },
  { name: 'Flashbulb', duration: '׳׳™׳¨׳•׳¢׳™׳ ׳“׳¨׳׳˜׳™׳™׳', capacity: '׳—׳–׳§ ׳׳׳•׳“', example: '׳׳™׳₪׳” ׳”׳™׳™׳× ׳‘-11/9', icon: 'נ’¥' },
  { name: 'Prospective', duration: '׳׳–׳›׳•׳¨ ׳׳¢׳×׳™׳“', capacity: '׳׳•׳’׳‘׳', example: '׳׳§׳—׳× ׳×׳¨׳•׳₪׳”', icon: 'נ“…' },
  { name: 'Autobiographical', duration: '׳¡׳™׳₪׳•׳¨ ׳—׳™׳™׳', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳™׳©׳™׳™׳', icon: 'נ“–' },
  { name: 'Spatial', duration: '׳׳₪׳•׳× ׳•׳׳™׳§׳•׳׳™׳', capacity: '׳‘׳׳×׳™ ׳׳•׳’׳‘׳', example: '׳ ׳™׳•׳•׳˜ ׳‘׳¢׳™׳¨', icon: 'נ—÷ן¸' },
  { name: 'Emotional', duration: '׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™', capacity: '׳—׳–׳§ ׳׳׳•׳“', example: '׳₪׳—׳“ ׳׳›׳׳‘', icon: 'נ˜¨' },
  { name: 'Echoic', duration: '׳–׳™׳›׳¨׳•׳ ׳©׳׳™׳¢׳×׳™', capacity: '3-4 ׳©׳ ׳™׳•׳×', example: '׳—׳–׳¨׳” ׳¢׳ ׳׳™׳׳™׳', icon: 'נ‘‚' },
]

export default function BrainMemory() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳"
      subtitle="׳”׳׳•׳— ׳©׳•׳׳¨ ׳”׳›׳"
      icon="נ§ "
      functions={TYPES}
      accent="success"
    />
  )
}
