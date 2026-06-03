import BrainCard from './BrainCard'

const TOPICS = [
  { name: 'REM Sleep', desc: '׳©׳™׳ ׳” ׳—׳׳•׳׳™׳× - ׳’׳׳™׳ ׳׳”׳™׳¨׳™׳', brain: 'Amygdala ׳₪׳¢׳™׳, PFC ׳׳›׳•׳‘׳”', meaning: '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳™, ׳–׳™׳›׳¨׳•׳', icon: 'נ’­' },
  { name: 'Lucid Dreaming', desc: '׳—׳׳•׳ ׳‘׳”׳§׳™׳¥ - ׳׳•׳“׳¢׳•׳× ׳‘׳—׳׳•׳', brain: 'DLPFC ׳׳•׳₪׳¢׳ ׳—׳׳§׳™׳×', meaning: '׳©׳׳™׳˜׳” ׳‘׳—׳׳•׳', icon: 'ג¨' },
  { name: 'Nightmares', desc: '׳¡׳™׳•׳˜׳™׳ - ׳—׳׳•׳׳•׳× ׳׳₪׳—׳™׳“׳™׳', brain: 'Amygdala hyperactive', meaning: '׳׳—׳¥, ׳˜׳¨׳׳•׳׳”, ׳—׳¨׳“׳”', icon: 'נ˜±' },
  { name: 'Dream Recall', desc: '׳–׳›׳™׳¨׳× ׳—׳׳•׳׳•׳×', brain: 'Hippocampus, transition ׳-REM', meaning: '׳׳ ׳©׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳–׳›׳™׳¨׳”', icon: 'נ“' },
  { name: 'Freud', desc: '׳₪׳¨׳•׳™׳“ - ׳“׳¨׳ ׳”׳׳׳ ׳׳—׳׳•׳', brain: 'Unconscious desires', meaning: '׳—׳׳•׳ = wish fulfillment', icon: 'נ›‹ן¸' },
  { name: 'Activation-Synthesis', desc: '׳”׳×׳¢׳•׳¨׳¨׳•׳×-׳¡׳™׳ ׳×׳–׳” - Hobson', brain: 'Brainstem ׳׳•׳₪׳¢׳, cortex ׳׳¡׳‘׳™׳¨', meaning: '׳—׳׳•׳ = ׳¡׳™׳₪׳•׳¨ ׳׳§׳¨׳׳™', icon: 'ג¡' },
  { name: 'Threat Simulation', desc: '׳¡׳™׳׳•׳׳¦׳™׳™׳× ׳׳™׳•׳ - Revonsuo', brain: 'Amygdala, motor cortex', meaning: '׳—׳׳•׳ = ׳׳™׳׳•׳ ׳”׳™׳©׳¨׳“׳•׳×', icon: 'נ›¡ן¸' },
  { name: 'Memory Consolidation', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳', brain: 'Hippocampus replay', meaning: '׳—׳׳•׳׳•׳× = replay ׳׳™׳“׳¢', icon: 'נ§ ' },
  { name: 'Problem Solving', desc: '׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× ׳‘׳—׳׳•׳', brain: 'PFC ׳—׳•׳₪׳©׳™ ׳׳׳’׳‘׳׳•׳×', meaning: '׳—׳™׳‘׳•׳¨׳™׳ ׳—׳“׳©׳™׳', icon: 'נ’¡' },
  { name: 'Sleep Paralysis', desc: '׳©׳™׳×׳•׳§ ׳©׳™׳ ׳”', brain: 'REM atonia + ׳׳•׳“׳¢׳•׳×', meaning: '׳׳₪׳—׳™׳“ ׳׳‘׳ ׳‘׳˜׳•׳—', icon: 'נ˜°' },
  { name: 'Hypnagogic', desc: '׳”׳׳•׳¦׳™׳ ׳¦׳™׳•׳× ׳‘׳”׳™׳¨׳“׳׳•׳×', brain: '׳’׳‘׳•׳ ׳‘׳™׳ ׳¢׳¨׳•׳× ׳׳©׳™׳ ׳”', meaning: '׳—׳•׳•׳™׳•׳× ׳׳•׳–׳¨׳•׳× ׳‘׳›׳ ׳™׳¡׳” ׳׳©׳™׳ ׳”', icon: 'נ”®' },
  { name: 'Deja Reve', desc: '׳—׳׳•׳ ׳©׳ ׳¨׳׳” ׳׳•׳›׳¨', brain: 'False memory, familiarity', meaning: '׳—׳•׳©׳‘׳™׳ ׳©׳—׳׳׳• ׳׳× ׳”׳¢׳×׳™׳“', icon: 'נ”' },
  { name: 'Prophetic Dreams', desc: '׳—׳׳•׳׳•׳× ׳ ׳‘׳•׳׳™׳™׳', brain: 'Confirmation bias', meaning: '׳–׳•׳›׳¨׳™׳ ׳¨׳§ ׳׳× ׳©׳§׳¨׳”', icon: 'נ”®' },
  { name: 'Daydreaming', desc: '׳—׳׳•׳׳•׳× ׳‘׳”׳§׳™׳¥', brain: 'Default Mode Network ׳₪׳¢׳™׳', meaning: '׳×׳›׳ ׳•׳, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳—׳–׳™׳•׳', icon: 'ג˜ן¸' },
  { name: 'Dream Content', desc: '׳×׳•׳›׳ ׳—׳׳•׳׳•׳×', brain: '70% ׳©׳׳™׳׳™, ׳¨׳’׳©׳™', meaning: '׳—׳¨׳“׳•׳×, ׳¨׳“׳™׳₪׳”, ׳ ׳₪׳™׳׳”', icon: 'נ“' },
]

export default function BrainDreams() {
  return (
    <BrainCard
      title="׳—׳׳•׳׳•׳× ׳•׳”׳׳•׳—"
      subtitle="׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳›׳©׳׳ ׳• ׳—׳•׳׳׳™׳"
      icon="נ’­"
      functions={TOPICS}
      accent="warning"
    />
  )
}
