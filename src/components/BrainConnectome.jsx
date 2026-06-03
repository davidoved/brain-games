import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'Micro', desc: '׳¡׳™׳ ׳₪׳¡׳•׳× ׳‘׳•׳“׳“׳•׳× ג€” connectomics', scale: '׳ ׳ ׳•׳׳˜׳¨', method: 'electron microscopy', icon: 'נ”¬' },
  { name: 'Meso', desc: '׳¢׳׳•׳“׳•׳× ׳§׳׳™׳₪׳” ג€” microcircuits', scale: '׳׳™׳§׳¨׳•׳', method: 'optogenetics, calcium imaging', icon: 'ג¡' },
  { name: 'Macro', desc: '׳׳–׳•׳¨׳™׳ ׳©׳׳׳™׳ ג€” tracts', scale: '׳׳™׳׳™׳׳˜׳¨-׳¡׳ ׳˜׳™׳׳˜׳¨', method: 'MRI, DTI, fMRI', icon: 'נ§ ' },
  { name: 'Human Connectome', desc: '1200 ׳׳©׳×׳×׳₪׳™׳ ג€” ׳׳™׳₪׳•׳™ ׳׳׳', scale: '׳›׳ ׳”׳׳•׳—', method: 'HCP ג€” NIH', icon: 'נ' },
  { name: 'Applications', desc: '׳׳—׳׳•׳×, ׳׳™׳©׳™׳•׳×, ׳׳׳™׳“׳”', scale: '׳§׳׳™׳ ׳™', method: 'connectome fingerprint', icon: 'נ¯' },
]

export default function BrainConnectome() {
  return (
    <BrainCard
      title="׳”׳§׳•׳ ׳§׳˜׳•׳"
      subtitle="׳׳™׳₪׳•׳™ ׳›׳ ׳”׳—׳™׳‘׳•׳¨׳™׳ ׳‘׳׳•׳—"
      icon="נ—÷ן¸"
      functions={LEVELS}
      accent="primary"
    />
  )
}
