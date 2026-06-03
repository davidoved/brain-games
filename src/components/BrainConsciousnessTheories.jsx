import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Global Workspace', desc: '׳׳•׳“׳¢׳•׳× = ׳’׳™׳©׳” ׳’׳׳•׳‘׳׳™׳× ׳׳׳™׳“׳¢', proponent: 'Baars, Dehaene', evidence: 'fMRI ג€” ׳₪׳¢׳™׳׳•׳× ׳׳×׳₪׳©׳˜׳×', icon: 'נ' },
  { name: 'Integrated Information', desc: '׳׳•׳“׳¢׳•׳× = Phi ג€” ׳׳™׳“׳× ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳”', proponent: 'Tononi (IIT)', evidence: '׳”׳¨׳‘׳” ׳—׳™׳‘׳•׳¨׳™׳ = ׳׳•׳“׳¢׳•׳×', icon: 'נ”—' },
  { name: 'Higher-Order Thought', desc: '׳׳•׳“׳¢׳•׳× = ׳׳—׳©׳‘׳” ׳¢׳ ׳׳—׳©׳‘׳”', proponent: 'Rosenthal', evidence: 'metacognition', icon: 'נ₪”' },
  { name: 'Predictive Processing', desc: '׳׳•׳“׳¢׳•׳× = ׳—׳™׳–׳•׳™ ׳׳™׳ ׳™׳׳׳™ ׳©׳ ׳©׳’׳™׳׳”', proponent: 'Friston', evidence: '׳”׳׳•׳— ׳—׳•׳–׳” ׳×׳׳™׳“', icon: 'נ”®' },
  { name: 'Panpsychism', desc: '׳×׳•׳“׳¢׳” ׳§׳™׳™׳׳× ׳‘׳›׳ ׳“׳‘׳¨ ג€” ׳‘׳¨׳׳•׳× ׳©׳•׳ ׳•׳×', proponent: 'Chalmers', evidence: '׳‘׳¢׳™׳™׳× ׳”׳§׳©׳” ג€” Hard Problem', icon: 'ג¨' },
]

export default function BrainConsciousnessTheories() {
  return (
    <BrainCard
      title="׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”"
      subtitle="׳׳™׳ ׳׳•׳“׳¢׳•׳× ׳׳×׳¢׳•׳¨׳¨׳×?"
      icon="נ"
      functions={THEORIES}
      accent="secondary"
    />
  )
}
