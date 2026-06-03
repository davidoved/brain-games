import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Habenula', desc: '׳”׳‘׳ ׳•׳׳” ג€” target', role: 'receives input from habenula via fasciculus retroflexus', icon: 'נ”—' },
  { name: 'Aversion', desc: '׳”׳™׳׳ ׳¢׳•׳× ג€” aversive', role: 'mediates aversive & negative reward signals', icon: 'נ˜°' },
  { name: 'Nicotine', desc: '׳ ׳™׳§׳•׳˜׳™׳ ג€” dependence', role: 'involved in nicotine withdrawal', icon: 'נ¬' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” midbrain', role: 'located in midbrain interpeduncular fossa', icon: 'נ“' },
  { name: 'Stress', desc: '׳׳—׳¥ ג€” response', role: 'modulates stress & anxiety responses', icon: 'נ’¢' },
]

export default function BrainInterpeduncularNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳™׳-׳¢׳§׳‘׳™"
      subtitle="Interpeduncular Nucleus ג€” ׳׳¨׳›׳– ׳”׳”׳™׳׳ ׳¢׳•׳×."
      icon="ג«"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
