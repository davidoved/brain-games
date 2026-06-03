import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳—׳™ ג€” production', role: 'produce CSF from choroid plexus', icon: 'נ’§' },
  { name: 'Horn', desc: '׳§׳¨׳ ג€” frontal/temporal', role: 'frontal, temporal, occipital horns', icon: 'נ‚' },
  { name: 'Hydrocephalus', desc: '׳׳™׳™׳׳× ׳¨׳׳© ג€” enlarged', role: 'enlarged ventricles = hydrocephalus', icon: 'נ' },
  { name: 'Foramen', desc: '׳׳•׳ ׳¨׳• ג€” interventricular', role: 'foramen of Monro connects to 3rd ventricle', icon: 'נ”—' },
  { name: 'Largest', desc: '׳”׳’׳“׳•׳ ג€” ventricles', role: 'largest ventricles in the brain', icon: 'נ”ן¸' },
]

export default function BrainLateralVentricles() {
  return (
    <BrainCard
      title="׳”׳—׳“׳¨׳™׳ ׳”׳¦׳“׳™׳™׳"
      subtitle="Lateral Ventricles ג€” ׳׳₪׳¢׳׳™ ׳”׳ ׳•׳–׳ ׳”׳׳•׳—׳™."
      icon="נ’§"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
