import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: '׳”׳₪׳¨׳¢׳× ׳׳׳™׳“׳” ׳‘׳—׳™׳©׳•׳‘', prevalence: '3-7%', icon: 'נ”¢' },
  { name: 'Number', desc: '׳§׳•׳©׳™ ׳‘׳™׳—׳¡׳™ ׳›׳׳•׳™׳•׳×', example: '׳”׳׳ 7 > 5?', icon: 'ג“' },
  { name: 'IPS', desc: 'Intra-Parietal Sulcus', role: '׳™׳™׳¦׳•׳’ ׳׳¡׳₪׳¨׳™', icon: 'נ§ ' },
  { name: 'Symbols', desc: '׳§׳•׳©׳™ ׳‘׳¡׳׳׳™׳', task: '6 ֳ— 7 = ?', icon: 'ג–ן¸' },
  { name: 'Co-occur', desc: '׳׳¢׳™׳×׳™׳ ׳¢׳ ׳“׳™׳¡׳׳§׳¦׳™׳”', overlap: '30-40%', icon: 'ג ן¸' },
]

export default function BrainDyscalculia() {
  return (
    <BrainCard
      title="׳“׳™׳¡׳§׳׳§׳•׳׳™׳”"
      subtitle="׳›׳©׳”׳׳¡׳₪׳¨׳™׳ ׳׳ ׳׳“׳‘׳¨׳™׳"
      icon="נ”¢"
      functions={ASPECTS}
      accent="success"
    />
  )
}
