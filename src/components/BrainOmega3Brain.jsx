import BrainCard from './BrainCard'

const ROLES = [
  { name: 'DHA', desc: '30% ׳׳׳׳‘׳¨׳ ׳× ׳”׳ ׳•׳™׳¨׳•׳ ג€” ׳©׳•׳׳ ׳׳•׳—', benefit: '׳׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳, ׳¨׳׳™׳™׳”', icon: 'נ§ ' },
  { name: 'EPA', desc: '׳׳¢׳›׳‘ ׳“׳׳§׳× ג€” anti-inflammatory', benefit: '׳“׳™׳›׳׳•׳, ׳—׳¨׳“׳”', icon: 'נ”¥' },
  { name: 'BDNF', desc: '׳׳’׳‘׳™׳¨ ׳™׳™׳¦׳•׳¨ ג€” ׳₪׳׳¡׳˜׳™׳•׳×', benefit: 'LTP, neurogenesis', icon: 'נ±' },
  { name: 'synaptic', desc: 'fluidity of membranes ג€” ׳×׳§׳©׳•׳¨׳×', benefit: '׳׳”׳™׳¨׳•׳× ׳׳•׳׳§׳•׳׳¨׳™׳×', icon: 'ג¡' },
  { name: 'neuroprotection', desc: '׳׳•׳ ׳¢ ׳ ׳™׳•׳•׳ ג€” Alzheimer', benefit: '׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳•׳¨׳”', icon: 'נ›¡ן¸' },
]

export default function BrainOmega3Brain() {
  return (
    <BrainCard
      title="׳׳•׳׳’׳” 3 ׳•׳׳•׳—"
      subtitle="DHA + EPA ג€” ׳“׳’׳™׳ = ׳׳•׳—"
      icon="נ"
      functions={ROLES}
      accent="primary"
    />
  )
}
