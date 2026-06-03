import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳”׳×׳¢׳‘׳¨׳•׳× ג€” 3 ׳©׳‘׳•׳¢׳•׳×', desc: 'Neural tube closure ג€” ׳”׳׳•׳— ׳׳×׳—׳™׳ ׳׳”׳×׳”׳•׳•׳× ׳׳©׳›׳‘׳× ectoderm.', highlight: '100,000 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳‘׳“׳§׳”', icon: 'נ¥' },
  { name: '׳¢׳•׳‘׳¨ ג€” 8 ׳©׳‘׳•׳¢׳•׳×', desc: 'Hemispheres, ventricles, cerebellum ׳׳×׳—׳™׳׳™׳ ׳׳”׳×׳”׳•׳•׳×. ׳ ׳“׳ ׳•׳“׳™׳ ׳¨׳׳©׳•׳ ׳™׳.', highlight: '250,000 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳“׳§׳” ג€” ׳”׳©׳™׳', icon: 'נ‘¶' },
  { name: '׳¢׳•׳‘׳¨ ג€” 24 ׳©׳‘׳•׳¢׳•׳×', desc: 'gyration ׳׳×׳—׳™׳׳” ג€” ׳”׳§׳׳˜׳™׳ ׳•׳”׳—׳¨׳™׳¦׳™׳ ׳ ׳•׳¦׳¨׳™׳. ׳×׳׳™ ׳’׳׳™׳” ׳׳×׳—׳™׳׳™׳ ׳׳™׳™׳¦׳¨ ׳׳™׳׳׳™׳.', highlight: '׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳— ׳׳×׳—׳™׳׳” ׳׳₪׳¢׳•׳', icon: 'נ§ ' },
  { name: '׳™׳׳•׳“ ג€” 40 ׳©׳‘׳•׳¢׳•׳×', desc: '100 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳. 50% ׳™׳׳•׳×׳• (apoptosis) ג€” pruning. ׳׳™׳׳׳™׳ ׳¦׳™׳” ׳׳×׳—׳™׳׳”.', highlight: 'Synaptic density = 2x ׳׳‘׳•׳’׳¨', icon: 'נ¼' },
  { name: '׳×׳™׳ ׳•׳§ ג€” 0-2 ׳©׳ ׳™׳', desc: 'Synaptogenesis ׳׳”׳™׳¨׳” ׳‘׳™׳•׳×׳¨. Critical periods ג€” ׳©׳₪׳”, ׳¨׳׳™׳™׳”. Myelination ׳׳׳©׳™׳.', highlight: '׳׳™׳׳•׳ ׳׳™׳׳” ׳¨׳׳©׳•׳ ׳” ~12 ׳—׳•׳“׳©׳™׳', icon: 'נ§¸' },
  { name: '׳™׳׳“׳•׳× ג€” 3-6 ׳©׳ ׳™׳', desc: 'Executive function ׳׳×׳₪׳×׳—. Prefrontal cortex ׳׳×׳—׳™׳ ׳׳”׳×׳‘׳’׳¨. Theory of mind.', highlight: 'Synaptic pruning ׳׳×׳—׳™׳', icon: 'נ§’' },
  { name: '׳™׳׳“׳•׳× ׳׳׳•׳—׳¨׳× ג€” 7-12', desc: 'Myelination ׳׳׳©׳™׳. Working memory ׳׳©׳×׳₪׳¨. Logical thinking.', highlight: 'Corpus callosum ׳׳×׳¢׳‘׳”', icon: 'נ“' },
  { name: '׳”׳×׳‘׳’׳¨׳•׳× ג€” 13-19', desc: 'Synaptic pruning ׳׳•׳’׳‘׳¨. Dopamine system ׳׳©׳×׳ ׳”. Risk-taking. Identity formation.', highlight: 'Prefrontal cortex ׳¢׳“׳™׳™׳ ׳׳ ׳‘׳©׳ ג€” ׳¢׳“ 25', icon: 'נ§‘ג€נ“' },
  { name: '׳‘׳’׳¨׳•׳× ׳¦׳¢׳™׳¨׳” ג€” 20-25', desc: 'Prefrontal cortex ׳‘׳©׳ ׳׳‘׳¡׳•׳£. Executive function ׳‘׳©׳™׳. Myelination ׳׳¡׳×׳™׳™׳.', highlight: '׳‘׳©׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳׳׳”', icon: 'נ†' },
  { name: '׳‘׳’׳¨׳•׳× ג€” 25-40', desc: '׳©׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. Processing speed, working memory, reasoning ׳‘׳©׳™׳.', highlight: 'Peak performance decade', icon: 'נ’×' },
  { name: '׳’׳™׳ ׳׳¢׳‘׳¨ ג€” 40-60', desc: 'Synaptic density ׳™׳•׳¨׳“׳× ׳׳׳™׳˜. Processing speed ׳™׳•׳¨׳“ 1% ׳׳©׳ ׳”. Wisdom ׳¢׳•׳׳”.', highlight: 'Crystallized IQ ׳’׳‘׳•׳”, fluid IQ ׳™׳•׳¨׳“', icon: 'נ¦‰' },
  { name: '׳–׳™׳§׳ ׳” ג€” 60+', desc: 'Hippocampal volume ׳™׳•׳¨׳“. Neurogenesis ׳׳׳©׳™׳›׳” ׳׳ ׳׳׳˜׳”. Cognitive reserve ׳§׳•׳‘׳¢.', highlight: 'Dementia risk rises but not inevitable', icon: 'נ³' },
]

export default function BrainDevelopmentTimeline() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ ׳–׳׳ ׳”׳×׳₪׳×׳—׳•׳× ׳”׳׳•׳—"
      subtitle="12 ׳©׳׳‘׳™׳ ג€” ׳׳”׳”׳×׳¢׳‘׳¨׳•׳× ׳•׳¢׳“ ׳”׳–׳™׳§׳ ׳”."
      icon="נ±"
      functions={STAGES}
      accent="warning"
    />
  )
}
