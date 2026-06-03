import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Roots', desc: '׳©׳•׳¨׳©׳™׳ ג€” bundle', role: 'bundle of lumbar & sacral nerve roots', icon: 'נ”—' },
  { name: 'Below', desc: '׳׳×׳—׳× ג€” L1', role: 'descends below L1 where cord ends', icon: 'ג¬‡ן¸' },
  { name: 'Horse', desc: '׳¡׳•׳¡ ג€” tail', role: 'resembles a horse\'s tail', icon: 'נ´' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” syndrome', role: 'cauda equina syndrome = surgical emergency', icon: 'נ¨' },
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳—׳™ ג€” surrounds', role: 'floats freely in CSF within thecal sac', icon: 'נ’§' },
]

export default function BrainCaudaEquina() {
  return (
    <BrainCard
      title="׳–׳ ׳‘ ׳”׳¡׳•׳¡"
      subtitle="Cauda Equina ג€” ׳©׳•׳¨׳©׳™ ׳”׳¢׳¦׳‘׳™׳ ׳׳×׳—׳× ׳׳—׳•׳˜ ׳”׳©׳“׳¨׳”."
      icon="נ´"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
