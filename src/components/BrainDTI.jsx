import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'DTI', desc: 'Diffusion Tensor Imaging', measure: '׳׳™׳ ׳׳‘׳ ג€” tracts', icon: 'נ§µ' },
  { name: 'FA', desc: 'Fractional Anisotropy', meaning: '׳›׳™׳•׳•׳ ׳™׳•׳× ׳©׳ ׳׳™׳', icon: 'נ“' },
  { name: 'Tractography', desc: '׳׳™׳₪׳•׳™ ׳׳¡׳׳•׳׳™׳', output: '3D tracts', icon: 'נ—÷ן¸' },
  { name: 'Damage', desc: '׳₪׳’׳™׳¢׳” ׳‘׳׳¡׳׳•׳׳™׳', finding: 'FA ׳™׳•׳¨׳“', icon: 'ג ן¸' },
  { name: 'Concussion', desc: '׳—׳‘׳׳” ׳§׳׳”', finding: 'DTI ׳׳’׳׳” ׳׳₪׳ ׳™ MRI', icon: 'נ§ ' },
]

export default function BrainDTI() {
  return (
    <BrainCard
      title="DTI"
      subtitle="׳”׳“׳׳™׳™׳× ׳˜׳ ׳¡׳•׳¨ ׳“׳™׳₪׳•׳–׳™׳”"
      icon="נ§µ"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
