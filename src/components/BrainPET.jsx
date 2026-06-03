import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'PET', desc: 'Positron Emission Tomography', tracer: '׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™', icon: 'ג˜¢ן¸' },
  { name: 'FDG', desc: 'FDG-PET', measure: '׳׳˜׳‘׳•׳׳™׳–׳ ׳’׳׳•׳§׳•׳–', icon: 'נ”¥' },
  { name: 'Amyloid', desc: 'Amyloid imaging', tracers: 'PiB, florbetapir', icon: 'נ§ ' },
  { name: 'Dopamine', desc: 'Dopamine system', tracer: 'F-DOPA', icon: 'ג¡' },
  { name: 'Limitation', desc: '׳׳’׳‘׳׳”', issue: '׳¨׳“׳™׳•׳׳§׳˜׳™׳‘׳™, ׳™׳§׳¨', icon: 'ג ן¸' },
]

export default function BrainPET() {
  return (
    <BrainCard
      title="PET Scan"
      subtitle="׳”׳“׳׳™׳™׳× ׳₪׳׳™׳˜׳× ׳₪׳•׳–׳™׳˜׳¨׳•׳ ׳™׳"
      icon="ג˜¢ן¸"
      functions={ASPECTS}
      accent="success"
    />
  )
}
