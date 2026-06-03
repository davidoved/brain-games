import BrainCard from './BrainCard'

const PRINCIPLES = [
  { name: 'Grounding', desc: '׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳‘׳•׳¡׳¡׳× ׳’׳•׳£', example: '׳׳˜׳׳₪׳•׳¨׳•׳× ג€” "׳”׳‘׳ ׳×׳™"', icon: 'נ¦¶' },
  { name: 'Simulation', desc: '׳׳•׳— ׳׳“׳׳” ׳₪׳¢׳•׳׳•׳× ׳’׳•׳₪׳ ׳™׳•׳×', example: '׳§׳•׳¨׳׳™׳ ׳¢׳ ׳¨׳™׳¦׳” ג€” ׳׳•׳₪׳¢׳ motor', icon: 'נƒ' },
  { name: 'Metaphor', desc: '׳—׳ = ׳™׳“׳™׳“׳•׳×׳™, ׳§׳¨ = ׳¢׳•׳™׳™׳ ׳•׳×', example: 'warm cup ג†’ social warmth', icon: 'ג˜•' },
  { name: 'Gesture', desc: '׳×׳ ׳•׳¢׳•׳× ׳™׳“׳™׳™׳ ׳׳¡׳™׳™׳¢׳•׳× ׳—׳©׳™׳‘׳”', example: '׳׳×׳׳˜׳™׳§׳” ג€” counting', icon: 'ג‹' },
  { name: 'Extended', desc: '׳›׳׳™׳ = ׳—׳׳§ ׳׳”׳’׳•׳£', example: '׳׳§׳ ׳¢׳™׳•׳•׳¨ ג€” ׳׳•׳— ׳׳¨׳—׳™׳‘ body schema', icon: 'נ”§' },
]

export default function BrainEmbodiedCognitionDetailed() {
  return (
    <BrainCard
      title="׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳£"
      subtitle="׳”׳’׳•׳£ ׳׳¢׳¦׳‘ ׳׳× ׳”׳׳—׳©׳‘׳”"
      icon="נ§"
      functions={PRINCIPLES}
      accent="success"
    />
  )
}
