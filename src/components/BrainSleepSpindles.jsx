import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Spindles', desc: '׳¡׳₪׳™׳ ׳“׳׳™ ׳©׳™׳ ׳”', shape: ' bursts 12-14Hz', icon: 'נ€' },
  { name: 'Stage', desc: '׳©׳׳‘ N2', occurrence: '׳‘׳×׳—׳™׳׳× ׳©׳™׳ ׳”', icon: 'נ’₪' },
  { name: 'Thalamus', desc: '׳×׳׳׳•׳¡', role: 'pacemaker of spindles', icon: 'נ§ ' },
  { name: 'Memory', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳', finding: '׳™׳•׳×׳¨ spindles = ׳™׳•׳×׳¨ ׳–׳™׳›׳¨׳•׳', icon: 'נ§©' },
  { name: 'Aging', desc: '׳™׳¨׳™׳“׳” ׳‘׳’׳™׳', effect: '׳₪׳—׳•׳× spindles, ׳₪׳—׳•׳× consolidation', icon: 'נ‘´' },
]

export default function BrainSleepSpindles() {
  return (
    <BrainCard
      title="Sleep Spindles"
      subtitle="׳’׳׳™׳ ׳©׳׳—׳–׳§׳™׳ ׳–׳™׳›׳¨׳•׳"
      icon="נ€"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
