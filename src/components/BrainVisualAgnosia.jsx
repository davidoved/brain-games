import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Object', desc: '׳—׳₪׳¥ ג€” agnosia', role: 'cannot recognize objects by sight', icon: 'נ“¦' },
  { name: 'Apperceptive', desc: '׳×׳₪׳™׳¡׳×׳™ ג€” type', role: 'failure to form a coherent percept', icon: 'נ‘ן¸' },
  { name: 'Associative', desc: '׳׳¡׳•׳¦׳™׳׳˜׳™׳‘׳™ ג€” type', role: 'percept formed but cannot access meaning', icon: 'נ”—' },
  { name: 'Prosopagnosia', desc: '׳₪׳¨׳¦׳•׳£ ג€” face', role: 'specific inability to recognize faces', icon: 'נ˜' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” occipital', role: 'bilateral occipital-temporal damage', icon: 'ג ן¸' },
]

export default function BrainVisualAgnosia() {
  return (
    <BrainCard
      title="׳׳’׳ ׳•׳–׳™׳” ׳¨׳׳™׳™׳×׳™׳×"
      subtitle="Visual Agnosia ג€” ׳׳™ ׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ׳‘׳¨׳׳™׳™׳”."
      icon="נ‘ן¸"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
