import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Tapered', desc: '׳׳—׳•׳“׳“ ג€” cone', role: 'tapered distal end of spinal cord', icon: 'נ”÷' },
  { name: 'L1', desc: 'L1 ג€” level', role: 'terminates at L1-L2 in adults', icon: 'נ“' },
  { name: 'Sacral', desc: '׳¡׳§׳¨׳׳™ ג€” nerves', role: 'gives rise to sacral spinal nerves', icon: 'נ”—' },
  { name: 'Filum', desc: '׳—׳•׳˜ ג€” terminale', role: 'filum terminale continues from conus', icon: 'נ§µ' },
  { name: 'Cauda', desc: '׳¡׳•׳¡ ג€” equina', role: 'cauda equina = lumbar/sacral roots below', icon: 'נ´' },
]

export default function BrainConusMedullaris() {
  return (
    <BrainCard
      title="׳”׳—׳•׳“ ׳”׳׳•׳—׳™"
      subtitle="Conus Medullaris ג€” ׳§׳¦׳” ׳—׳•׳˜ ׳”׳©׳“׳¨׳”."
      icon="נ”÷"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
