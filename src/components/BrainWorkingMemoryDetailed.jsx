import BrainCard from './BrainCard'

const COMPONENTS = [
  { name: 'Phonological Loop', desc: '׳׳•׳׳׳” ׳₪׳•׳ ׳•׳׳•׳’׳™׳× - ׳–׳™׳›׳¨׳•׳ ׳©׳׳™׳¢׳×׳™', capacity: '7ֲ±2 items, 1.5-2 seconds', brain: 'Broca\'s area, left parietal', example: '׳–׳›׳™׳¨׳× ׳׳¡׳₪׳¨ ׳˜׳׳₪׳•׳', icon: 'נ‘‚' },
  { name: 'Visuospatial Sketchpad', desc: '׳׳•׳— ׳¦׳™׳•׳¨ ׳•׳™׳–׳•׳׳׳™', capacity: '4-5 objects, brief', brain: 'Occipital, parietal, right hemisphere', example: '׳ ׳™׳•׳•׳˜ ׳׳ ׳˜׳׳™ ׳‘׳׳¨׳—׳‘', icon: 'נ‘ן¸' },
  { name: 'Episodic Buffer', desc: '׳‘׳׳₪׳¨ ׳׳₪׳™׳–׳•׳“׳™ - ׳׳©׳׳‘ ׳׳™׳“׳¢', capacity: '4 chunks, multi-modal', brain: 'Hippocampus, PFC', example: '׳©׳™׳׳•׳‘ ׳¦׳׳™׳ + ׳×׳׳•׳ ׳” + ׳׳©׳׳¢׳•׳×', icon: 'נ“¦' },
  { name: 'Central Executive', desc: '׳׳ ׳”׳ ׳׳¨׳›׳–׳™ - ׳‘׳§׳¨׳”', capacity: 'Resource allocation, attention', brain: 'Dorsolateral PFC', example: 'Switching between tasks', icon: 'נ¯' },
  { name: 'Attention Gate', desc: '׳©׳¢׳¨ ׳§׳©׳‘ - ׳‘׳—׳™׳¨׳× ׳׳” ׳ ׳›׳ ׳¡', capacity: 'Selective, sustained, divided', brain: 'Anterior cingulate, PFC', example: '׳”׳×׳¢׳׳׳•׳× ׳׳¨׳¢׳© ׳‘׳¨׳§׳¢', icon: 'נ×' },
  { name: 'Rehearsal', desc: '׳×׳¨׳’׳•׳ ׳×׳×-׳•׳•׳§׳׳׳™ - refresh', capacity: 'Prevents decay', brain: 'Articulatory loop, Broca\'s', example: '"׳׳•׳׳¨׳™׳" ׳׳¡׳₪׳¨׳™׳ ׳‘׳¨׳׳©', icon: 'נ—£ן¸' },
  { name: 'Chunking', desc: '׳§׳™׳‘׳•׳¥ - ׳”׳’׳“׳׳× ׳§׳™׳‘׳•׳׳×', capacity: '4 chunks vs 7 items', brain: 'PFC - pattern recognition', example: '1492-1789 = 2 chunks', icon: 'נ§©' },
  { name: 'Decay', desc: '׳“׳¢׳™׳›׳” - ׳׳™׳‘׳•׳“ ׳׳™׳“׳¢', capacity: '15-30 seconds without rehearsal', brain: 'Synaptic weakening', example: '׳©׳•׳›׳—׳™׳ ׳׳¡׳₪׳¨ ׳׳ ׳׳ ׳—׳•׳–׳¨׳™׳', icon: 'ג³' },
  { name: 'Interference', desc: '׳”׳₪׳¨׳¢׳” - ׳׳™׳“׳¢ ׳—׳“׳© ׳׳₪׳¨׳™׳¢', capacity: 'Proactive & retroactive', brain: 'Overlapping representations', example: '׳׳׳™׳“׳× ׳©׳₪׳” ׳©׳ ׳™׳™׳” ׳׳₪׳¨׳™׳¢׳” ׳׳¨׳׳©׳•׳ ׳”', icon: 'ג¡' },
  { name: 'Capacity Limits', desc: '׳׳’׳‘׳׳•׳× ׳§׳™׳‘׳•׳׳× - Cowan', capacity: '4ֲ±1 chunks (not 7)', brain: 'PFC, parietal - resource limit', example: '׳§׳©׳” ׳׳–׳›׳•׳¨ ׳™׳•׳×׳¨ ׳-4 ׳“׳‘׳¨׳™׳', icon: 'נ“' },
  { name: 'Training', desc: '׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', capacity: 'Can expand with practice', brain: 'n-back training, dual n-back', example: '׳׳™׳׳•׳ n-back ׳׳©׳₪׳¨ IQ ׳ ׳•׳–׳׳™', icon: 'נ’×' },
  { name: 'Aging', desc: '׳”׳–׳“׳§׳ ׳•׳× ׳•׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', capacity: 'Declines with age', brain: 'PFC atrophy, white matter loss', example: '׳§׳•׳©׳™ ׳‘-multitasking ׳׳—׳¨׳™ 60', icon: 'נ‘´' },
  { name: 'Stress Effects', desc: '׳׳—׳¥ ׳₪׳•׳’׳¢ ׳‘׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', capacity: 'Cortisol impairs PFC', brain: 'HPA axis ג†’ PFC disruption', example: '׳‘׳׳—׳¥ ׳©׳•׳›׳—׳™׳ ׳׳× ׳”׳“׳‘׳¨׳™׳', icon: 'נ˜°' },
  { name: 'Neurotransmitters', desc: '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•-WM', capacity: 'Dopamine optimal level', brain: 'Too little or too much = impaired', example: 'ADHD = dopamine low, WM poor', icon: 'ג¡' },
  { name: 'Individual Differences', desc: '׳”׳‘׳“׳׳™׳ ׳‘׳™׳ ׳׳ ׳©׳™׳', capacity: 'Correlates with IQ, reading', brain: 'PFC size, white matter integrity', example: '׳׳ ׳©׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳§׳™׳‘׳•׳׳× WM', icon: 'נ“ˆ' },
]

export default function BrainWorkingMemoryDetailed() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” - ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳”׳׳¢׳¨׳›׳× ׳©׳׳—׳–׳™׳§׳” ׳׳™׳“׳¢ ׳–׳׳ ׳™"
      icon="נ§ "
      functions={COMPONENTS}
      accent="teal"
    />
  )
}
