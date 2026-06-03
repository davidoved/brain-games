import BrainCard from './BrainCard'

const MAPS = [
  { name: 'Homunculus', desc: 'cortical map ג€” ׳׳•׳₪׳¢׳ ׳’׳•׳£', feature: '׳™׳“׳™׳™׳, ׳©׳₪׳×׳™׳™׳ ׳’׳“׳•׳׳•׳×', icon: 'נ§' },
  { name: 'Plasticity', desc: '׳׳₪׳” ׳׳©׳×׳ ׳” ג€” limb loss', feature: 'amputation ג†’ nearby takeover', icon: 'נ”„' },
  { name: 'Tool', desc: '׳׳§׳ ׳¢׳™׳•׳•׳¨ = ׳—׳׳§ ׳׳׳₪׳”', feature: 'parietal extends body', icon: 'נ”§' },
  { name: 'Distortion', desc: '׳”׳₪׳¨׳¢׳•׳× ׳‘body image', feature: 'anorexia ג€” ׳©׳•׳׳ ׳׳•׳’׳–׳', icon: 'נ˜µ' },
  { name: 'Pain', desc: 'cortical pain map', feature: 'phantom pain ג€” ׳׳₪׳” ׳₪׳¢׳™׳׳”', icon: 'נ©¹' },
]

export default function BrainBodyMaps() {
  return (
    <BrainCard
      title="׳׳₪׳•׳× ׳’׳•׳£ ׳‘׳׳•׳—"
      subtitle="׳”׳•׳׳•׳ ׳§׳•׳׳•׳¡ ג€” ׳’׳•׳£ ׳‘׳׳•׳—"
      icon="נ—÷ן¸"
      functions={MAPS}
      accent="success"
    />
  )
}
