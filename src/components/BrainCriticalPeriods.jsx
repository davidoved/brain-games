import BrainCard from './BrainCard'

const PERIODS = [
  { name: 'Vision', desc: '0-3 years ג€” ocular dominance', closure: 'monocular deprivation ג†’ permanent', icon: 'נ‘ן¸' },
  { name: 'Language', desc: '0-7 years ג€” phoneme learning', closure: 'accent after 7', icon: 'נ—£ן¸' },
  { name: 'Sound', desc: '0-1 year ג€” auditory tuning', closure: 'native language sounds', icon: 'נ‘‚' },
  { name: 'Social', desc: 'early attachment ג€” trust', closure: 'orphanage effects', icon: 'נ₪' },
  { name: 'Second', desc: 'adolescence ג€” social brain', window: 'prefrontal maturation', icon: 'נ§‘' },
]

export default function BrainCriticalPeriods() {
  return (
    <BrainCard
      title="׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×"
      subtitle="׳—׳׳•׳ ׳•׳× ׳׳•׳—׳™׳™׳ ׳©׳׳™׳ ׳ ׳—׳•׳–׳¨׳™׳"
      icon="ג°"
      functions={PERIODS}
      accent="teal"
    />
  )
}
