import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Type', desc: '׳×׳׳™ ׳׳₪׳ ׳“׳™׳׳”', category: 'glia', icon: 'נ§¬' },
  { name: 'Lining', desc: '׳׳¦׳₪׳™׳ ׳—׳׳׳™ ׳׳•׳—', location: '׳—׳“׳¨׳™ ׳׳•׳— + ventricles', icon: 'נ ' },
  { name: 'Cilia', desc: '׳¨׳™׳¡׳™׳', function: '׳×׳ ׳•׳¢׳× CSF', icon: 'נ' },
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳”׳׳™ ׳©׳“׳¨׳”', production: '׳׳₪׳ ׳“׳™׳׳” + choroid plexus', icon: 'נ’§' },
  { name: 'Barrier', desc: '׳׳—׳¡׳•׳ ׳“׳-CSF', role: 'blood-CSF barrier', icon: 'נ›¡ן¸' },
]

export default function BrainEpendymalCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳׳₪׳ ׳“׳™׳׳”"
      subtitle="׳”׳׳¦׳₪׳” ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳—"
      icon="נ§¬"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
