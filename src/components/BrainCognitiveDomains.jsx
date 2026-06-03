import BrainCard from './BrainCard'

const DOMAINS = [
  { name: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', description: '׳”׳™׳›׳•׳׳× ׳׳©׳׳•׳¨ ׳•׳׳×׳׳¨׳ ׳׳™׳“׳¢ ׳׳˜׳•׳•׳— ׳§׳¦׳¨', brain: '׳§׳׳™׳₪׳× ׳׳•׳— ׳§׳“׳-׳׳¦׳—׳™׳× dorsolateral (DLPFC)', tests: 'N-Back, Digit Span, Corsi Blocks', improve: 'Dual N-Back, Chunking, Mnemonics', icon: 'נ§©' },
  { name: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳', description: '׳׳—׳¡׳•׳ ׳׳™׳“׳ ׳׳‘׳•׳¡׳¡ ׳©׳ ׳™׳', brain: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳§׳׳™׳₪׳” ׳׳¦׳—׳™׳×, ׳׳׳™׳’׳“׳׳”', tests: 'Word List Recall, Visual Reproduction', improve: 'Spaced Repetition, Memory Palace, Sleep', icon: 'נ“' },
  { name: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™', description: '׳”׳×׳׳§׳“׳•׳× ׳‘׳׳˜׳¨׳” ׳¨׳׳•׳•׳ ׳˜׳™׳× ׳•׳¡׳™׳ ׳•׳ ׳¨׳¢׳©', brain: 'Parietal Cortex, Frontal Eye Fields, ACC', tests: 'Visual Search, Flanker, Dichotic Listening', improve: 'Meditation, Focus Games, White Noise', icon: 'נ¯' },
  { name: '׳§׳©׳‘ ׳׳—׳•׳׳§', description: '׳‘׳™׳¦׳•׳¢ ׳׳©׳™׳׳•׳× ׳׳¨׳•׳‘׳•׳× ׳‘׳•-׳–׳׳ ׳™׳×', brain: 'PFC, Parietal Cortex, Basal Ganglia', tests: 'Dual Task, Trail Making B', improve: 'Task Switching Training, Reduce Load', icon: 'ג†”ן¸' },
  { name: '׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“', description: '׳׳”׳™׳¨׳•׳× ׳©׳‘׳” ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳׳™׳“׳¢', brain: '׳§׳׳™׳₪׳× ׳”׳׳•׳—, ׳׳•׳— ׳§׳˜׳, ׳¢׳¦׳‘׳™׳ ׳”׳™׳§׳₪׳™׳™׳', tests: 'Simple RT, Choice RT, IT', improve: 'Reaction Training, Sleep, Caffeine', icon: 'ג¡' },
  { name: '׳’׳׳™׳©׳•׳× ׳׳—׳©׳‘׳×׳™׳×', description: '׳”׳×׳—׳׳₪׳•׳× ׳‘׳™׳ ׳׳©׳™׳׳•׳× ׳•׳׳¡׳˜׳¨׳˜׳’׳™׳•׳×', brain: 'PFC, ACC, Striatum', tests: 'Wisconsin Card Sorting, Task Switch', improve: 'Switch Games, Novel Experiences', icon: 'נ”„' },
  { name: '׳×׳›׳ ׳•׳ ׳•׳׳¨׳’׳•׳', description: '׳—׳™׳–׳•׳™ ׳¦׳¢׳“׳™׳ ׳•׳׳¨׳’׳•׳ ׳₪׳¢׳•׳׳•׳×', brain: 'PFC ventromedial, dorsolateral', tests: 'Tower of London, Porteus Mazes', improve: 'Strategy Games, Goal Setting', icon: 'נ“‹' },
  { name: '׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳•׳×', description: '׳¢׳¦׳™׳¨׳× ׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳׳˜׳™׳×', brain: 'PFC, Right Inferior Frontal Gyrus', tests: 'Stop-Signal Task, Go/No-Go', improve: 'Mindfulness, Meditation, Inhibition Games', icon: 'נ›‘' },
  { name: '׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳×', description: '׳”׳‘׳ ׳× ׳׳¨׳—׳‘, ׳׳¨׳—׳§, ׳›׳™׳•׳•׳', brain: 'Parietal Cortex, Hippocampus, Entorhinal', tests: 'Mental Rotation, Spatial Span', improve: 'Puzzles, Navigation, Video Games', icon: 'נ—÷ן¸' },
  { name: '׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳×׳™', description: '׳–׳™׳”׳•׳™ ׳§׳•׳׳•׳×, ׳׳ ׳™׳₪׳•׳׳¦׳™׳” ׳§׳•׳׳™׳×', brain: 'Temporal Lobe, Auditory Cortex, Planum Temporale', tests: 'Pitch Discrimination, Dichotic', improve: 'Music Training, Language Learning', icon: 'נ‘‚' },
  { name: '׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™', description: '׳–׳™׳”׳•׳™ ׳¦׳•׳¨׳•׳×, ׳¦׳‘׳¢׳™׳, ׳×׳ ׳•׳¢׳”', brain: 'Occipital Cortex, V1-V5, Parietal', tests: 'Visual Search, Pattern Recognition', improve: 'Visual Training, Art, Observation', icon: 'נ‘ן¸' },
  { name: '׳—׳©׳™׳‘׳” ׳׳•׳’׳™׳×', description: '׳—׳•׳§׳™ ׳׳•׳’׳™׳§׳”, ׳¡׳™׳׳•׳’׳™׳–׳׳™׳, ׳§׳©׳¨׳™׳', brain: 'PFC, Parietal, Basal Ganglia', tests: 'Raven Matrices, Logic Puzzles', improve: 'Math, Chess, Logic Games', icon: 'נ§®' },
  { name: '׳™׳¦׳™׳¨׳×׳™׳•׳×', description: '׳—׳©׳™׳‘׳” ׳׳§׳•׳¨׳™׳×, ׳₪׳×׳¨׳•׳ ׳•׳× ׳׳ ׳©׳’׳¨׳×׳™׳™׳', brain: 'Default Mode Network, PFC, Temporal', tests: 'Alternate Uses Test, Remote Associates', improve: 'Divergent Thinking, Arts, Travel', icon: 'נ¨' },
  { name: '׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳×', description: '׳–׳™׳”׳•׳™ ׳¨׳’׳©׳•׳× ׳©׳ ׳¢׳¦׳׳™ ׳•׳׳—׳¨׳™׳', brain: 'Amygdala, Insula, OFC, MPFC', tests: 'Reading the Mind in the Eyes', improve: 'Empathy Practice, Social Interaction', icon: 'ג₪ן¸' },
  { name: '׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', description: '׳ ׳™׳˜׳•׳¨, ׳”׳×׳׳׳” ׳•׳×׳™׳§׳•׳ ׳˜׳¢׳•׳™׳•׳×', brain: 'ACC, PFC, Insula', tests: 'Stroop, Flanker, Error Awareness', improve: 'Error-Focused Training, Feedback', icon: 'נ®' },
  { name: '׳©׳₪׳”', description: '׳”׳₪׳§׳” ׳•׳”׳‘׳ ׳× ׳©׳₪׳”', brain: 'Broca, Wernicke, Angular Gyrus', tests: 'Verbal Fluency, Token Test', improve: 'Reading, Learning Languages, Word Games', icon: 'נ’¬' },
]

export default function BrainCognitiveDomains() {
  return (
    <BrainCard
      title="׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳"
      subtitle="16 ׳™׳›׳•׳׳•׳× ׳׳ ׳˜׳׳™׳•׳× ׳•׳׳™׳₪׳” ׳”׳ ׳‘׳׳•׳—"
      icon="נ—÷ן¸"
      functions={DOMAINS}
      accent="primary"
    />
  )
}
