import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Location', desc: 'postcentral gyrus', lobe: 'parietal', icon: 'נ§ ' },
  { name: 'Map', desc: 'cortical homunculus', proportion: '׳׳™׳‘׳¨׳™׳ = ׳™׳™׳¦׳•׳’ ׳§׳•׳¨׳˜׳™׳§׳׳™', icon: 'נ—÷ן¸' },
  { name: 'Receptors', desc: '׳§׳•׳׳˜׳ ׳™ ׳—׳™׳©׳”', types: '׳׳—׳¥, ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳›׳׳‘', icon: 'נ₪' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳×', example: 'amputation ג†’ invasion', icon: 'נ”„' },
  { name: 'Damage', desc: '׳₪׳’׳™׳¢׳”', result: '׳׳ esthesia ׳׳•׳׳“', icon: 'ג ן¸' },
]

export default function BrainSomatosensoryCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™"
      subtitle="׳׳₪׳× ׳”׳’׳•׳£ ׳‘׳׳•׳—"
      icon="נ₪"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
