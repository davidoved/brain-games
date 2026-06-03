import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Hearing', desc: '׳©׳׳™׳¢׳” ג€” relay', role: 'thalamic relay for auditory pathway', icon: 'נ‘‚' },
  { name: 'Inferior', desc: '׳§׳•׳׳™׳§׳•׳׳•׳¡ ג€” input', role: 'receives input from inferior colliculus', icon: 'נ“¡' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” A1', role: 'projects to primary auditory cortex', icon: 'נ§ ' },
  { name: 'Tonotopy', desc: '׳˜׳•׳ ׳•׳˜׳•׳₪׳™׳” ג€” frequency map', role: 'organized by sound frequency', icon: 'נ¹' },
  { name: 'Reflex', desc: '׳¨׳₪׳׳§׳¡ ג€” startle', role: 'medial subnucleus ג†’ startle pathway', icon: 'נ’¥' },
]

export default function BrainMedialGeniculateBody() {
  return (
    <BrainCard
      title="׳”׳’׳•׳£ ׳”׳‘׳¨׳›׳™ ׳”׳×׳™׳›׳•׳"
      subtitle="MGN ג€” ׳×׳—׳ ׳× ׳”׳׳¢׳‘׳¨ ׳”׳©׳׳™׳¢׳×׳™׳× ׳©׳ ׳”׳×׳׳׳•׳¡."
      icon="נ‘‚"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
