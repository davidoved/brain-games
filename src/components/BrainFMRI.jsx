import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'fMRI', desc: 'Functional MRI', measure: 'BOLD ג€” Blood Oxygen', icon: 'נ§²' },
  { name: 'BOLD', desc: 'Blood Oxygen Level Dependent', signal: 'oxy > deoxy = more activity', icon: 'נ”´' },
  { name: 'Spatial', desc: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳׳¨׳—׳‘׳™׳×', precision: '1-3mm', icon: 'נ¯' },
  { name: 'Temporal', desc: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳–׳׳ ׳™׳×', lag: '5-8 seconds delay', icon: 'ג±ן¸' },
  { name: 'Resting', desc: 'Resting-state fMRI', use: 'networks, connectivity', icon: 'נ§ ' },
]

export default function BrainFMRI() {
  return (
    <BrainCard
      title="fMRI"
      subtitle="׳”׳“׳׳™׳™׳× ׳×׳”׳•׳“׳” ׳׳’׳ ׳˜׳™׳× ׳×׳₪׳§׳•׳“׳™׳×"
      icon="נ§²"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
