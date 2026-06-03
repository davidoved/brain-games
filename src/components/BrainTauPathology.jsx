import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Hyperphosphorylation', desc: 'phosphate groups', result: 'detached from microtubules', icon: 'ג¡' },
  { name: 'Oligomers', desc: 'paired helical filaments', toxicity: 'synaptic', icon: 'נ”—' },
  { name: 'Tangles', desc: 'intracellular', location: 'cell body', icon: 'נ€' },
  { name: 'Spread', desc: 'connected regions', mechanism: 'trans-synaptic', icon: 'נ' },
  { name: 'Braak', desc: '6 stages', start: 'entorhinal ג†’ neocortex', icon: 'נ“' },
  { name: 'Microglia', desc: 'immune response', effect: 'neuroinflammation', icon: 'נ”¥' },
  { name: 'Astrocytes', desc: 'reactive gliosis', effect: 'scar formation', icon: 'ג­' },
  { name: 'Synapse Loss', desc: 'early dysfunction', result: 'memory decline', icon: 'נ’”' },
  { name: 'Axonal Transport', desc: 'traffic jam', effect: 'cell starvation', icon: 'נ§' },
  { name: 'Cell Death', desc: 'apoptosis/necrosis', result: 'brain atrophy', icon: 'נ’€' },
  { name: 'Glymphatic', desc: 'clearance impaired', result: 'tau accumulation', icon: 'נ' },
  { name: 'Proteasome', desc: 'degradation failure', result: 'tau buildup', icon: 'נ”„' },
  { name: 'Acetylation', desc: 'tau acetylation', result: 'stabilized pathology', icon: 'ג¡' },
  { name: 'Propagation', desc: 'seeded aggregation', spread: 'intercellular spread', icon: 'נ“¦' },
  { name: 'Neurotoxicity', desc: 'gain of function', result: 'synaptic dysfunction', icon: 'ג˜ ן¸' },
  { name: 'Thermodynamics', desc: 'protein stability', result: 'aggregation favored', icon: 'נ¡ן¸' },
  { name: 'Immunotherapy', desc: 'anti-tau antibodies', result: 'clinical trials ongoing', icon: 'נ’‰' },
]

export default function BrainTauPathology() {
  return (
    <BrainCard
      title="׳₪׳×׳•׳׳•׳’׳™׳™׳× Tau"
      subtitle="׳¡׳׳™׳׳™׳ ג€” ׳׳ ׳¨׳§ ׳‘׳׳׳¦׳”׳™׳™׳׳¨"
      icon="נ€"
      functions={STAGES}
      accent="primary"
    />
  )
}
