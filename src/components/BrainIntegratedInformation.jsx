import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Phi', desc: 'integrated information ג€” ־¦', meaning: 'more than sum of parts', icon: '־¦' },
  { name: 'Integration', desc: 'information unification', test: 'split-brain ג€” ־¦ ג†“', icon: 'נ”—' },
  { name: 'Exclusion', desc: 'one mechanism at a time', result: 'no overlapping consciousness', icon: 'ג‹' },
  { name: 'Complex', desc: 'maximally irreducible', contrast: 'photodiode ג€” ־¦ = 1', icon: 'נ’' },
  { name: 'Panpsychism', desc: 'even simple systems have ־¦', implication: 'consciousness is fundamental', icon: 'ג¨' },
]

export default function BrainIntegratedInformation() {
  return (
    <BrainCard
      title="Integrated Information"
      subtitle="IIT ג€” ׳×׳•׳“׳¢׳” = ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳”"
      icon="־¦"
      functions={CONCEPTS}
      accent="coral"
    />
  )
}
