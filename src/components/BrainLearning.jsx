import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Classical Conditioning', desc: '׳”׳×׳ ׳™׳” ׳§׳׳׳¡׳™׳× - Pavlov', brain: 'Amygdala, cerebellum - ׳§׳©׳¨ ׳‘׳™׳ ׳’׳™׳¨׳•׳™ ׳׳×׳’׳•׳‘׳”', example: 'Pavlov\'s dogs - ׳₪׳¢׳׳•׳ ׳•׳׳•׳›׳', icon: 'נ””' },
  { name: 'Operant Conditioning', desc: '׳”׳×׳ ׳™׳” ׳׳•׳₪׳¨׳˜׳ ׳˜׳™׳× - Skinner', brain: 'Striatum, dopamine - ׳×׳’׳׳•׳ ׳•׳¢׳•׳ ׳©', example: '׳—׳•׳׳“׳” ׳׳•׳—׳¦׳× ׳¢׳ ׳“׳•׳•׳©׳” ׳׳§׳‘׳׳× ׳׳•׳›׳', icon: 'נ­' },
  { name: 'Habit Formation', desc: '׳”׳¨׳’׳ - basal ganglia loop', brain: 'Putamen, caudate - S-R ׳—׳•׳–׳¨', example: '׳ ׳¡׳™׳¢׳” ׳׳•׳˜׳•׳׳˜׳™׳× ׳׳¢׳‘׳•׳“׳”', icon: 'נ”„' },
  { name: 'Skill Acquisition', desc: '׳¨׳›׳™׳©׳× ׳׳™׳•׳׳ ׳•׳× - 3 ׳©׳׳‘׳™׳', brain: 'Cognitive ג†’ Associative ג†’ Autonomous', example: '׳׳׳™׳“׳× ׳ ׳’׳™׳ ׳” ׳¢׳ ׳₪׳¡׳ ׳×׳¨', icon: 'נ¹' },
  { name: 'Declarative Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳“׳§׳׳¨׳˜׳™׳‘׳™ - ׳¢׳•׳‘׳“׳•׳× ׳•׳׳™׳¨׳•׳¢׳™׳', brain: 'Hippocampus ג†’ Neocortex', example: '׳‘׳™׳¨׳× ׳¦׳¨׳₪׳×, ׳™׳•׳ ׳”׳—׳×׳•׳ ׳”', icon: 'נ“' },
  { name: 'Procedural Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳₪׳¨׳•׳¦׳“׳•׳¨׳׳™ - "׳™׳“׳¢ ׳׳™׳"', brain: 'Basal ganglia, cerebellum, motor cortex', example: '׳¨׳›׳™׳‘׳” ׳¢׳ ׳׳•׳₪׳ ׳™׳™׳, ׳”׳§׳׳“׳”', icon: 'נ´' },
  { name: 'Emotional Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™ - ׳—׳–׳§ ׳‘׳׳™׳•׳—׳“', brain: 'Amygdala modulates hippocampus', example: '׳–׳•׳›׳¨׳™׳ ׳׳™׳₪׳” ׳”׳™׳™׳ ׳• ׳‘-11/9', icon: 'נ’¥' },
  { name: 'Fear Learning', desc: '׳׳׳™׳“׳× ׳₪׳—׳“ - ׳׳”׳™׳¨׳” ׳•׳¢׳׳™׳“׳”', brain: 'Amygdala - conditioning ׳—׳–׳§ ׳‘׳׳™׳•׳—׳“', example: '׳₪׳—׳“ ׳׳›׳׳‘׳™׳ ׳׳—׳¨׳™ ׳ ׳©׳™׳›׳”', icon: 'נ˜¨' },
  { name: 'Extinction', desc: '׳›׳™׳‘׳•׳™ - ׳׳׳™׳“׳” ׳—׳“׳©׳” ׳׳ ׳׳•׳—׳§׳× ׳™׳©׳ ׳”', brain: 'vmPFC - ׳׳‘׳§׳¨ ׳׳× ׳”-Amygdala', example: '׳—׳©׳™׳₪׳” ׳”׳“׳¨׳’׳×׳™׳× ׳׳¡׳™׳¨׳” ׳₪׳—׳“', icon: 'נ›¡ן¸' },
  { name: 'Observational', desc: '׳׳׳™׳“׳” ׳×׳¦׳₪׳™׳×׳ ׳™׳× - Bandura', brain: 'Mirror neurons - ׳׳—׳§׳™׳ ׳•׳׳•׳׳“׳™׳', example: '׳™׳׳“ ׳¨׳•׳׳” ׳•׳׳—׳§׳” ׳”׳•׳¨׳™׳', icon: 'נ‘€' },
  { name: 'Insight Learning', desc: '׳×׳•׳‘׳ ׳” - "׳׳׳”!" ׳¨׳’׳¢', brain: 'PFC, anterior temporal - ׳—׳™׳‘׳•׳¨׳™׳ ׳׳ ׳¦׳₪׳•׳™׳™׳', example: '׳₪׳×׳¨׳•׳ ׳₪׳×׳׳•׳׳™ ׳©׳ ׳—׳™׳“׳”', icon: 'נ’¡' },
  { name: 'Transfer', desc: '׳”׳¢׳‘׳¨׳× ׳׳׳™׳“׳” - ׳׳ ׳•׳©׳ ׳׳ ׳•׳©׳', brain: 'PFC - ׳׳›׳׳™׳ ׳›׳׳׳™׳', example: '׳׳×׳׳˜׳™׳§׳” ׳¢׳•׳–׳¨׳× ׳‘׳₪׳™׳–׳™׳§׳”', icon: 'נ”—' },
  { name: 'Meta-Learning', desc: '׳׳׳™׳“׳” ׳¢׳ ׳”׳׳׳™׳“׳”', brain: 'PFC - ׳׳‘׳§׳¨ ׳•׳׳©׳₪׳¨ ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳×', example: '"׳׳ ׳™ ׳׳ ׳˜׳•׳‘ ׳‘׳–׳™׳›׳¨׳•׳" ג†’ ׳©׳™׳ ׳•׳™ ׳׳¡׳˜׳¨׳˜׳’׳™׳”', icon: 'נ§ ' },
  { name: 'Sleep & Learning', desc: '׳©׳™׳ ׳” ׳׳—׳–׳§׳× ׳׳׳™׳“׳”', brain: 'Hippocampus ג†” Neocortex replay', example: '׳׳׳•׳“ ׳•׳™׳©׳•׳ - ׳–׳›׳¨ ׳™׳•׳×׳¨ ׳˜׳•׳‘', icon: 'נ˜´' },
  { name: 'Reinforcement', desc: '׳׳׳™׳“׳× ׳—׳™׳–׳•׳§ - AI ׳•׳׳•׳—', brain: 'Dopamine prediction error - TD learning', example: 'AlphaGo, Dopamine neurons - ׳׳•׳×׳• ׳¢׳™׳§׳¨׳•׳', icon: 'נ₪–' },
]

export default function BrainLearning() {
  return (
    <BrainCard
      title="׳׳׳™׳“׳” ׳•׳”׳׳•׳—"
      subtitle="׳׳ ׳’׳ ׳•׳ ׳™ ׳”׳׳׳™׳“׳” ׳”׳׳•׳—׳™׳™׳"
      icon="נ“"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
