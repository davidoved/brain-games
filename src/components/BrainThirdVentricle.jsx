import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Midline', desc: '׳§׳• ׳׳׳¦׳¢ ג€” cavity', role: 'midline cavity between thalami', icon: 'נ“' },
  { name: 'Hypothalamus', desc: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” floor', role: 'floor = hypothalamus', icon: 'נ›‘' },
  { name: 'Thalamus', desc: '׳×׳׳׳•׳¡ ג€” walls', role: 'lateral walls = thalami', icon: 'נ”€' },
  { name: 'Foramen', desc: '׳¡׳™׳׳‘׳™׳•׳¡ ג€” aqueduct', role: 'connects to cerebral aqueduct posteriorly', icon: 'נ”—' },
  { name: 'Pineal', desc: '׳׳¦׳˜׳¨׳•׳‘׳ ג€” recess', role: 'pineal recess near pineal gland', icon: 'נ²' },
]

export default function BrainThirdVentricle() {
  return (
    <BrainCard
      title="׳”׳—׳“׳¨ ׳”׳©׳׳™׳©׳™"
      subtitle="Third Ventricle ג€” ׳‘׳™׳ ׳”׳×׳׳׳•׳¡׳™׳."
      icon="נ“"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
