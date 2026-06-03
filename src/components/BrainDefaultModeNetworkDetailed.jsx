import BrainCard from './BrainCard'

const NODES = [
  { name: 'mPFC ג€” ׳׳“׳™׳׳ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳', role: 'Self-referential thought, autobiographical memory, social cognition', activation: 'Active during rest, mind-wandering, thinking about self/others', deactivation: 'Deactivated during focused tasks', icon: 'נ‘₪' },
  { name: 'PCC ג€” Posterior Cingulate', role: 'Hub of DMN ג€” highest metabolic demand, most connected node', activation: 'Internal thought, memory retrieval, self-projection', deactivation: 'Strong deactivation during external tasks', icon: 'נ”—' },
  { name: 'Angular Gyrus ג€” ׳–׳•׳•׳™׳×׳™', role: 'Semantic processing, reading, metaphor, self-other distinction', activation: 'Narrative comprehension, theory of mind, memory integration', deactivation: 'Math, spatial reasoning', icon: 'נ“–' },
  { name: 'Temporal Parietal Junction (TPJ)', role: 'Perspective taking, belief attribution, attention reorienting', activation: 'Thinking about others\' mental states, false belief tasks', deactivation: 'Physical causality tasks', icon: 'נ‘ן¸' },
  { name: 'Hippocampus ג€” ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', role: 'Memory consolidation, scene construction, imagination', activation: 'Remembering past, imagining future (episodic simulation)', deactivation: 'Working memory tasks', icon: 'נ§ ' },
  { name: 'Medial Temporal Lobe', role: 'Memory encoding, contextual binding', activation: 'Rest, consolidation, mind-wandering with memory content', deactivation: 'Novel perceptual tasks', icon: 'נ’¾' },
]

export default function BrainDefaultModeNetworkDetailed() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳׳¦׳‘ ׳”׳׳•׳’׳“׳¨ (DMN)"
      subtitle="׳”׳¨׳©׳× ׳©׳₪׳¢׳™׳׳” ׳›׳©׳׳×׳” ׳׳ ׳¢׳•׳©׳” ׳›׳׳•׳ ג€” 70% ׳׳”׳–׳׳!"
      icon="נ•¸ן¸"
      functions={NODES}
      accent="primary"
    />
  )
}
