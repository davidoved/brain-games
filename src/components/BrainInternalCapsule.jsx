import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor Pathway', desc: '׳׳¡׳׳•׳ ׳׳•׳˜׳•׳¨׳™ ג€” corticospinal', role: 'cortex ג†’ spinal cord ג€” movement', icon: 'נƒ' },
  { name: 'Sensory Pathway', desc: '׳׳¡׳׳•׳ ׳—׳•׳©׳™ ג€” thalamocortical', role: 'thalamus ג†’ cortex ג€” sensation', icon: 'ג‹' },
  { name: 'Speech', desc: '׳“׳™׳‘׳•׳¨ ג€” corticobulbar', role: 'cortex ג†’ brainstem ג€” articulation', icon: 'נ—£ן¸' },
  { name: 'Visual', desc: '׳¨׳׳™׳™׳” ג€” optic radiations', role: 'LGN ג†’ visual cortex', icon: 'נ‘ן¸' },
  { name: 'Stroke', desc: '׳©׳‘׳¥ ג€” lacunar infarct', role: 'small vessel disease ג€” pure motor', icon: 'ג ן¸' },
]

export default function BrainInternalCapsule() {
  return (
    <BrainCard
      title="׳”׳›׳™׳₪׳¡׳•׳׳” ׳”׳₪׳ ׳™׳׳™׳×"
      subtitle="׳¦׳•׳׳× ׳׳¡׳׳•׳׳™׳ ג€” ׳׳•׳˜׳•׳¨׳™, ׳—׳•׳©׳™, ׳“׳™׳‘׳•׳¨."
      icon="נ“¦"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
