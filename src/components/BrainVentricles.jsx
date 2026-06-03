import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Lateral', desc: '׳—׳“׳¨׳™׳ ׳¦׳“׳“׳™׳™׳ ג€” ׳©׳ ׳™', role: 'largest ג€” frontal/occipital horns', icon: 'ג¬…ן¸' },
  { name: 'Third', desc: '׳—׳“׳¨ ׳©׳׳™׳©׳™ ג€” ׳׳¨׳›׳–', role: 'thalamus borders ג€” foramen Monro', icon: 'נ”¼' },
  { name: 'Fourth', desc: '׳—׳“׳¨ ׳¨׳‘׳™׳¢׳™ ג€” ׳’׳‘׳¢׳•׳', role: 'pons/cerebellum ג€” apertures', icon: 'נ”½' },
  { name: 'CSF Flow', desc: '׳–׳¨׳™׳׳× ׳ ׳•׳–׳ ג€” choroid plexus', role: 'produced 500ml/day ג€” absorbed', icon: 'נ’§' },
  { name: 'Hydrocephalus', desc: '׳׳™׳™׳׳× ג€” too much CSF', role: 'shunt ג€” ventriculoperitoneal', icon: 'נ' },
]

export default function BrainVentricles() {
  return (
    <BrainCard
      title="׳—׳“׳¨׳™ ׳”׳׳•׳—"
      subtitle="׳—׳׳׳™׳ ׳׳׳׳™ ׳ ׳•׳–׳ ג€” ׳‘׳׳™׳׳”, ׳”׳–׳ ׳”, ׳ ׳™׳§׳•׳–."
      icon="נ"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
