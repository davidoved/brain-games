import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Sensory', desc: '׳—׳™׳©׳” ג€” primary', role: 'primary somatosensory cortex ג€” BA 1,2,3', icon: 'נ‘†' },
  { name: 'Homunculus', desc: '׳”׳•׳׳•׳ ׳§׳•׳׳•׳¡ ג€” map', role: 'sensory homunculus for body sensation', icon: 'נ—÷ן¸' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” perception', role: 'discriminative pain & temperature', icon: 'נ©¹' },
  { name: 'Touch', desc: '׳׳’׳¢ ג€” fine', role: 'fine touch & pressure discrimination', icon: 'ג‹' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ג€” map', role: 'rapid remapping after deafferentation', icon: 'נ”„' },
]

export default function BrainPostcentralGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳׳—׳•׳¨-׳׳¨׳›׳–׳™"
      subtitle="Postcentral Gyrus ג€” ׳§׳׳™׳₪׳” ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™׳× ׳¨׳׳©׳™׳×."
      icon="נ‘†"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
