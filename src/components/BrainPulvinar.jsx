import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Visual', desc: '׳¨׳׳™׳™׳” ג€” attention', role: 'selective visual attention & salience', icon: 'נ‘ן¸' },
  { name: 'Largest', desc: '׳”׳’׳“׳•׳ ג€” thalamic', role: 'largest nucleus of the thalamus', icon: 'נ”ן¸' },
  { name: 'PPC', desc: '׳§׳׳™׳₪׳” ׳׳—׳•׳¨׳™׳× ג€” connection', role: 'connected to posterior parietal cortex', icon: 'נ”—' },
  { name: 'Neglect', desc: '׳”׳׳ ׳’׳ ׳§׳˜ ג€” lesion', role: 'damage ג†’ hemispatial neglect', icon: 'ג ן¸' },
  { name: 'Language', desc: '׳©׳₪׳” ג€” involvement', role: 'involved in language processing', icon: 'נ’¬' },
]

export default function BrainPulvinar() {
  return (
    <BrainCard
      title="׳”׳₪׳•׳׳‘׳™׳ ׳¨"
      subtitle="Pulvinar ג€” ׳§׳©׳‘ ׳¨׳׳™׳™׳×׳™ ׳•׳©׳׳׳•׳×."
      icon="נ†"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
