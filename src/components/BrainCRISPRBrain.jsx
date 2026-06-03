import BrainCard from './BrainCard'

const APPLICATIONS = [
  { name: 'Huntington', desc: 'mutant huntingtin ג€” knock out', status: '׳׳—׳§׳¨ preclinical', hope: '׳¨׳™׳₪׳•׳™ ׳׳₪׳©׳¨׳™', icon: 'נ§¬' },
  { name: 'Alzheimer', desc: 'APOE4 ג€” risk factor', status: '׳׳—׳§׳¨ ג€” knock-in mice', hope: '׳”׳₪׳—׳×׳× ׳¡׳™׳›׳•׳', icon: 'נ§ ' },
  { name: 'Fragile X', desc: 'FMR1 ג€” retardation', status: '׳׳—׳§׳¨ ג€” gene correction', hope: '׳×׳™׳§׳•׳ ׳’׳ ׳˜׳™', icon: 'ג¨' },
  { name: 'Autism', desc: 'SHANK3 ג€” syndromic', status: '׳׳—׳§׳¨ ג€” models', hope: '׳”׳‘׳ ׳× ׳׳ ׳’׳ ׳•׳ ׳™׳', icon: 'נ”—' },
  { name: 'Brain Tumors', desc: 'CAR-T + CRISPR ג€” targeting', status: 'clinical trials', hope: '׳˜׳™׳₪׳•׳ ׳™׳¢׳™׳', icon: 'נ¯' },
]

export default function BrainCRISPRBrain() {
  return (
    <BrainCard
      title="CRISPR ׳‘׳׳•׳—"
      subtitle="׳¢׳¨׳™׳›׳” ׳’׳ ׳˜׳™׳× ג€” ׳¢׳×׳™׳“ ׳”׳˜׳™׳₪׳•׳"
      icon="ג‚ן¸"
      functions={APPLICATIONS}
      accent="primary"
    />
  )
}
