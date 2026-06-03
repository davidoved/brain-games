import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Cerebellum', desc: '׳׳•׳©׳׳™׳× ג€” climbing fibers', role: 'only source of climbing fibers', icon: 'נ§ ' },
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” learning', role: 'motor error correction signals', icon: 'נ‹ן¸' },
  { name: 'Timing', desc: '׳×׳–׳׳•׳ ג€” clock', role: 'sub-millisecond interval timing', icon: 'ג±ן¸' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ג€” LTD', role: 'drives cerebellar long-term depression', icon: 'נ”„' },
  { name: 'Structure', desc: '׳׳‘׳ ׳” ג€” convoluted', role: 'wrinkled appearance ג†’ large surface', icon: 'נ§½' },
]

export default function BrainInferiorOlive() {
  return (
    <BrainCard
      title="׳”׳–׳™׳× ׳”׳×׳—׳×׳•׳ ׳”"
      subtitle="Inferior Olive ג€” ׳׳׳׳“׳× ׳”׳׳•׳©׳׳™׳× ׳׳×׳ ׳•׳¢׳”."
      icon="נ«’"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
