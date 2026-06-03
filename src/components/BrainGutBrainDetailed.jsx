import BrainCard from './BrainCard'

const PATHWAYS = [
  { name: 'Vagus', desc: '90% ascending ג€” ׳׳¢׳™׳™׳ ׳׳׳•׳—', signal: 'mechanical, chemical', effect: 'stress, satiety', icon: 'נ”—' },
  { name: 'Microbiome', desc: 'bacteria ג†’ metabolites', signal: 'SCFAs, tryptophan', effect: 'mood, immunity', icon: 'נ¦ ' },
  { name: 'HPA Axis', desc: 'stress ג€” cortisol', signal: 'CRH ג†’ ACTH ג†’ cortisol', effect: 'gut permeability', icon: 'ג¡' },
  { name: 'Immune', desc: 'cytokines ג€” inflammation', signal: 'IL-6, TNF-alpha', effect: 'depression, fatigue', icon: 'נ›¡ן¸' },
  { name: 'Enteric', desc: 'second brain ג€” 500M neurons', signal: 'local reflexes', effect: 'digestion, mood', icon: 'נ§ ' },
]

export default function BrainGutBrainDetailed() {
  return (
    <BrainCard
      title="׳¦׳™׳¨ ׳׳¢׳™-׳׳•׳—"
      subtitle="׳”׳“׳¨׳›׳™׳ ׳©׳׳¢׳™׳™׳ ׳׳“׳‘׳¨׳™׳ ׳¢׳ ׳”׳׳•׳—"
      icon="נ”„"
      functions={PATHWAYS}
      accent="accent"
    />
  )
}
