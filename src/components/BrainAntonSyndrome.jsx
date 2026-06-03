import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Blindness', desc: '׳¢׳™׳•׳•׳¨׳•׳ ג€” denial', role: 'denies cortical blindness', icon: 'נ‘ן¸' },
  { name: 'Confabulation', desc: '׳§׳•׳ ׳₪׳‘׳•׳׳¦׳™׳” ג€” stories', role: 'confabulates visual experiences', icon: 'נ“–' },
  { name: 'Bilateral', desc: '׳“׳•-׳¦׳“׳“׳™ ג€” occipital', role: 'bilateral occipital lobe damage', icon: 'ג«' },
  { name: 'Insight', desc: '׳×׳•׳‘׳ ׳” ג€” none', role: 'completely unaware of blindness', icon: 'נ’¡' },
  { name: 'Rare', desc: '׳ ׳“׳™׳¨ ג€” striking', role: 'rare but dramatically illustrates anosognosia', icon: 'נ’' },
]

export default function BrainAntonSyndrome() {
  return (
    <BrainCard
      title="׳×׳¡׳׳•׳ ׳× ׳׳ ׳˜׳•׳"
      subtitle="Anton Syndrome ג€” ׳”׳›׳—׳©׳× ׳¢׳™׳•׳•׳¨׳•׳."
      icon="נ’"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
