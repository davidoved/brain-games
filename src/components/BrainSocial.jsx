import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Theory of Mind', desc: '׳”׳‘׳ ׳× ׳׳—׳©׳‘׳•׳× ׳©׳ ׳׳—׳¨׳™׳', brain: 'mPFC, TPJ, temporal poles', deficit: '׳׳•׳˜׳™׳–׳ - ׳§׳•׳©׳™ ׳‘׳”׳‘׳ ׳× ׳›׳•׳•׳ ׳•׳×', icon: 'נ₪”' },
  { name: 'Mirror Neurons', desc: '׳×׳׳™׳ ׳©׳™׳•׳¨׳™׳ ׳›׳©׳׳ ׳• ׳¢׳•׳©׳™׳ ׳•׳›׳©׳׳ ׳• ׳¨׳•׳׳™׳', brain: 'Premotor cortex, inferior parietal', deficit: '׳§׳•׳©׳™ ׳‘׳—׳™׳§׳•׳™ ׳•׳׳׳™׳“׳” ׳—׳‘׳¨׳×׳™׳×', icon: 'נ×' },
  { name: 'Empathy', desc: '׳—׳™׳‘׳•׳¨ ׳¨׳’׳©׳™ ׳׳׳—׳¨', brain: 'Insula, ACC, mirror system', deficit: 'Psychopathy - ׳׳׳₪׳×׳™׳” ׳ ׳׳•׳›׳”', icon: 'ג₪ן¸' },
  { name: 'Face Recognition', desc: '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', brain: 'Fusiform face area (FFA)', deficit: 'Prosopagnosia - ׳׳™-׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳₪׳ ׳™׳', icon: 'נ‘₪' },
  { name: 'Social Reward', desc: '׳×׳’׳׳•׳ ׳—׳‘׳¨׳×׳™', brain: 'VTA, striatum, oxytocin', deficit: '׳“׳™׳›׳׳•׳ - ׳₪׳—׳•׳× ׳×׳’׳׳•׳ ׳—׳‘׳¨׳×׳™', icon: 'נ' },
  { name: 'Rejection', desc: '׳“׳—׳™׳™׳” ׳—׳‘׳¨׳×׳™׳× = ׳›׳׳‘ ׳₪׳™׳–׳™', brain: 'dACC, anterior insula - ׳›׳׳• ׳›׳׳‘ ׳₪׳™׳–׳™', deficit: '׳—׳¨׳“׳” ׳—׳‘׳¨׳×׳™׳× ׳׳•׳’׳‘׳¨׳×', icon: 'נ’”' },
  { name: 'In-group Bias', desc: '׳”׳¢׳“׳₪׳” ׳׳§׳‘׳•׳¦׳” ׳©׳׳ ׳•', brain: 'Amygdala, striatum - ׳₪׳—׳“ ׳׳׳—׳¨׳™׳', deficit: '׳’׳–׳¢׳ ׳•׳×, ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳ ׳§׳‘׳•׳¦׳×׳™׳™׳', icon: 'נ‘¥' },
  { name: 'Trust', desc: '׳׳׳•׳ - ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', brain: 'Amygdala ׳׳›׳•׳‘׳”, oxytocin ׳׳©׳•׳—׳¨׳¨', deficit: 'PTSD - ׳׳׳•׳ ׳ ׳׳•׳', icon: 'נ₪' },
  { name: 'Cooperation', desc: '׳©׳™׳×׳•׳£ ׳₪׳¢׳•׳׳”', brain: 'mPFC, striatum - ׳×׳’׳׳•׳ ׳¢׳ ׳©׳™׳×׳•׳£', deficit: '׳׳ ׳•׳›׳™׳•׳×, ׳—׳•׳¡׳¨ ׳©׳™׳×׳•׳£ ׳₪׳¢׳•׳׳”', icon: 'נ₪²' },
  { name: 'Gossip', desc: '׳¨׳›׳™׳׳•׳× - ׳׳™׳“׳¢ ׳—׳‘׳¨׳×׳™', brain: 'mPFC, temporal poles - ׳×׳™׳׳•׳¨׳™׳•׳× ׳׳•׳—', deficit: '׳׳™׳ - ׳₪׳•׳ ׳§׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×', icon: 'נ’¬' },
  { name: 'Social Hierarchy', desc: '׳׳¢׳׳“ ׳—׳‘׳¨׳×׳™', brain: 'PFC, striatum - ׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳׳¢׳׳“', deficit: '׳—׳¨׳“׳” ׳—׳‘׳¨׳×׳™׳×, ׳“׳™׳›׳׳•׳', icon: 'נ†' },
  { name: 'Loneliness', desc: '׳‘׳“׳™׳“׳•׳× = ׳¡׳™׳›׳•׳ ׳‘׳¨׳™׳׳•׳×׳™', brain: 'Amygdala hyperactive, PFC ׳™׳¨׳•׳“', deficit: '׳“׳™׳›׳׳•׳, ׳“׳׳ ׳¦׳™׳”, ׳¡׳™׳›׳•׳ ׳׳•׳’׳‘׳¨ ׳׳׳•׳•׳×', icon: 'נ˜”' },
  { name: 'Attachment', desc: '׳§׳©׳¨ ׳¨׳׳©׳•׳ ׳™', brain: 'Amygdala, oxytocin, dopamine', deficit: 'Avoidant, anxious attachment patterns', icon: 'נ‘¶' },
  { name: 'Social Norms', desc: '׳ ׳•׳¨׳׳•׳× ׳—׳‘׳¨׳×׳™׳•׳×', brain: 'mPFC, lateral PFC - internalization', deficit: '׳׳¡׳•׳¦׳™׳׳׳™׳•׳×, ׳”׳₪׳¨׳¢׳•׳× ׳׳™׳©׳™׳•׳×', icon: 'נ“‹' },
  { name: 'Charisma', desc: '׳§׳¨׳™׳–׳׳” - ׳׳ ׳”׳™׳’׳•׳×', brain: 'mPFC, amygdala - synchrony ׳¢׳ ׳׳—׳¨׳™׳', deficit: '׳§׳•׳©׳™ ׳‘׳”׳©׳₪׳¢׳” ׳—׳‘׳¨׳×׳™׳×', icon: 'ג¨' },
]

export default function BrainSocial() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳׳ ׳©׳™׳ ׳•׳™׳—׳¡׳™׳"
      icon="נ‘¥"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
