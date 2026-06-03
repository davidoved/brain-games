import BrainCard from './BrainCard'

const MODES = [
  { name: 'Low-intensity', desc: 'transcranial ג€” ׳׳ ׳₪׳•׳׳©׳ ׳™', use: '׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳', safety: '׳‘׳˜׳•׳—, ׳׳•׳©׳¨ FDA', icon: 'ד€°ן¸' },
  { name: 'Focused', desc: 'high frequency ג€” ׳׳׳•׳§׳“', use: 'essential tremor', safety: 'FDA approved', icon: 'נ¯' },
  { name: 'Blood-Brain', desc: 'microbubbles ג€” BBB opens', use: 'drug delivery', safety: '׳׳—׳§׳¨׳™', icon: 'נ×' },
  { name: 'Neuromodulation', desc: 'activates neurons ג€” sonogenetics', use: '׳׳—׳§׳¨ preclinical', safety: '׳‘׳‘׳“׳™׳§׳”', icon: 'ג¡' },
  { name: 'Thrombolysis', desc: 'dissolves clots ג€” stroke', use: 'emergency stroke', safety: 'FDA approved', icon: 'נ©¸' },
]

export default function BrainUltrasoundStim() {
  return (
    <BrainCard
      title="׳׳•׳׳˜׳¨׳¡׳׳•׳ ׳“ ׳•׳׳•׳—"
      subtitle="׳’׳׳™ ׳§׳•׳ ׳׳©׳™׳ ׳•׳™ ׳׳•׳—"
      icon="נ“¡"
      functions={MODES}
      accent="teal"
    />
  )
}
