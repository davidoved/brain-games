import BrainCard from './BrainCard'

const PERIODS = [
  { name: 'Visual', desc: 'monocular deprivation', window: 'birth ג€” ~8 years', icon: 'נ‘ן¸' },
  { name: 'Phonemic', desc: 'sound discrimination', window: 'birth ג€” ~1 year', icon: 'נ‘‚' },
  { name: 'Language', desc: 'grammar acquisition', window: 'birth ג€” puberty', icon: 'נ—£ן¸' },
  { name: 'Social', desc: 'attachment, trust', window: 'infancy', icon: 'נ‘¶' },
  { name: 'Music', desc: 'absolute pitch', window: 'childhood', icon: 'נµ' },
]

export default function BrainSensitivePeriods() {
  return (
    <BrainCard
      title="׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳×"
      subtitle="׳—׳׳•׳ ׳•׳× ׳”׳–׳“׳׳ ׳•׳× ג€” ׳׳ ׳׳₪׳¡׳₪׳¡"
      icon="ג°"
      functions={PERIODS}
      accent="teal"
    />
  )
}
