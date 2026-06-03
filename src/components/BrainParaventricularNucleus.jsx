import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'CRH', desc: 'CRH ג€” stress hormone', role: 'releases corticotropin-releasing hormone', icon: 'נ˜°' },
  { name: 'TRH', desc: 'TRH ג€” thyroid', role: 'thyrotropin-releasing hormone ג†’ TSH', icon: 'נ¦‹' },
  { name: 'Oxytocin', desc: '׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” social', role: 'synthesizes oxytocin for bonding & birth', icon: 'נ₪±' },
  { name: 'Vasopressin', desc: '׳•׳¡׳•׳₪׳¨׳¡׳™׳ ג€” water', role: 'produces ADH for osmoregulation', icon: 'נ’§' },
  { name: 'Appetite', desc: '׳×׳™׳׳‘׳•׳ ג€” satiety', role: 'CRH neurons suppress appetite', icon: 'נ½ן¸' },
]

export default function BrainParaventricularNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳₪׳¨׳”-׳—׳“׳¨׳™"
      subtitle="Paraventricular Nucleus ג€” ׳׳₪׳§׳“׳× ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳—׳¥."
      icon="נ”ן¸"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
