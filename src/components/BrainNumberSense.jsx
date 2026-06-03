import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Subitizing', desc: '׳¡׳₪׳™׳¨׳” ׳׳™׳™׳“׳™׳×', role: 'up to 4 items', icon: 'נ‘ן¸' },
  { name: 'Approximation', desc: '׳”׳¢׳¨׳›׳”', role: 'approximate number system', icon: 'נ“' },
  { name: 'Symbol', desc: '׳¡׳׳׳™׳', role: 'angular gyrus', icon: 'נ”£' },
  { name: 'Calculation', desc: '׳—׳™׳©׳•׳‘', role: 'prefrontal + parietal', icon: 'נ§®' }
]

export default function BrainNumberSense() {
  return (
    <BrainCard
      title="׳—׳•׳© ׳”׳׳¡׳₪׳¨׳™׳"
      subtitle="׳”׳™׳›׳•׳׳× ׳׳”׳‘׳™׳ ׳›׳׳•׳™׳•׳×."
      icon="נ”¢"
      functions={ITEMS}
      accent="teal"
    />
  )
}
