import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Grapheme-Color', desc: '׳׳•׳×-׳¦׳‘׳¢', role: 'most common', icon: 'נ”₪' },
  { name: 'Chromesthesia', desc: '׳¦׳׳™׳-׳¦׳‘׳¢', role: 'music ג†’ color', icon: 'נµ' },
  { name: 'Hyperconnectivity', desc: '׳”׳×׳§׳©׳¨׳•׳× ׳™׳×׳¨', role: 'cross-activation', icon: 'נ”—' },
  { name: 'Genetics', desc: '׳’׳ ׳˜׳™׳§׳”', role: 'familial clustering', icon: 'נ§¬' }
]

export default function BrainSynesthesia() {
  return (
    <BrainCard
      title="׳¡׳™׳ ׳¡׳×׳–׳™׳”"
      subtitle="׳—׳™׳©׳” ׳׳©׳•׳׳‘׳×."
      icon="נˆ"
      functions={ITEMS}
      accent="accent"
    />
  )
}
