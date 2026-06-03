import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Rhomboid', desc: '׳¨׳™׳‘׳•׳¢ ג€” fossa', role: 'floor = rhomboid fossa in pons & medulla', icon: 'נ”·' },
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳—׳™ ג€” flow', role: 'receives CSF from cerebral aqueduct', icon: 'נ’§' },
  { name: 'Apertures', desc: '׳₪׳×׳—׳™׳ ג€” Luschka/Magendie', role: 'lateral & median apertures drain to subarachnoid', icon: 'נ×' },
  { name: 'Cerebellum', desc: '׳׳•׳©׳׳™׳× ג€” roof', role: 'roof formed by cerebellum', icon: 'נ³' },
  { name: 'Central', desc: '׳×׳¢׳׳” ג€” canal', role: 'continuous with central canal of spinal cord', icon: 'נ' },
]

export default function BrainFourthVentricle() {
  return (
    <BrainCard
      title="׳”׳—׳“׳¨ ׳”׳¨׳‘׳™׳¢׳™"
      subtitle="Fourth Ventricle ג€” ׳‘׳™׳ ׳”׳׳•׳©׳׳™׳× ׳׳’׳–׳¢."
      icon="נ”·"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
