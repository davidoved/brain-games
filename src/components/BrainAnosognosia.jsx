import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Denial', desc: '׳”׳›׳—׳©׳” ג€” deficit', role: 'denial of one\'s own neurological deficit', icon: 'נ«' },
  { name: 'Hemiplegia', desc: '׳”׳׳™׳₪׳׳’׳™׳” ג€” common', role: 'most common with left hemiplegia', icon: 'נ¦¾' },
  { name: 'Right', desc: '׳™׳׳™׳ ג€” hemisphere', role: 'right parietal lobe lesions', icon: 'נ§ ' },
  { name: 'Anton', desc: '׳׳ ׳˜׳•׳ ג€” syndrome', role: 'denial of blindness ג€” cortical damage', icon: 'נ‘ן¸' },
  { name: 'Insight', desc: '׳×׳•׳‘׳ ׳” ג€” lack', role: 'profound lack of awareness & insight', icon: 'נ’¡' },
]

export default function BrainAnosognosia() {
  return (
    <BrainCard
      title="׳׳ ׳•׳¡׳•׳’׳ ׳•׳–׳™׳”"
      subtitle="Anosognosia ג€” ׳”׳›׳—׳©׳× ׳׳•׳’׳‘׳׳•׳×."
      icon="נ«"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
