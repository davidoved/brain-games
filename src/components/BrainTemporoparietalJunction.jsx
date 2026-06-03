import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Theory', desc: '׳×׳™׳׳•׳¨׳™׳× ג€” of mind', role: 'understanding others beliefs', icon: 'נ§ ' },
  { name: 'SelfOther', desc: '׳¢׳¦׳׳™-׳׳—׳¨ ג€” distinction', role: 'distinguishing self from others', icon: 'נ×' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” reorienting', role: 'ventral attention network node', icon: 'נ¯' },
  { name: 'Language', desc: '׳©׳₪׳” ג€” semantic', role: 'semantic integration & discourse', icon: 'נ’¬' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” neglect', role: 'damage ג†’ hemispatial neglect', icon: 'ג ן¸' },
]

export default function BrainTemporoparietalJunction() {
  return (
    <BrainCard
      title="׳׳₪׳’׳© ׳”׳˜׳׳₪׳•׳¨׳•׳₪׳¨׳™׳׳˜׳׳™"
      subtitle="TPJ ג€” ׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳× ׳•׳§׳©׳‘."
      icon="נ”„"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
