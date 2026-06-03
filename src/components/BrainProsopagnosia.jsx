import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Definition', desc: '׳׳™-׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳₪׳ ׳™׳', severity: '׳’׳ ׳‘׳ ׳™ ׳׳©׳₪׳—׳”', icon: 'נ˜¶' },
  { name: 'Acquired', desc: '׳₪׳’׳™׳¢׳” ׳׳•׳—׳™׳×', cause: 'stroke, TBI', icon: 'נ§ ' },
  { name: 'Developmental', desc: '׳׳׳™׳“׳”', prevalence: '2.5%', icon: 'נ§’' },
  { name: 'Fusiform', desc: 'fusiform face area', role: '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', icon: 'נ¯' },
  { name: 'Compensate', desc: '׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳₪׳™׳¦׳•׳™', methods: '׳§׳•׳, ׳”׳׳™׳›׳”, ׳©׳™׳¢׳¨', icon: 'ג…' },
]

export default function BrainProsopagnosia() {
  return (
    <BrainCard
      title="׳₪׳¨׳•׳¡׳•׳₪׳׳’׳ ׳•׳–׳™׳”"
      subtitle="׳¢׳™׳•׳•׳¨׳•׳ ׳₪׳ ׳™׳"
      icon="נ˜¶"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
