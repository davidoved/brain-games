import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Retrograde', desc: '׳¨׳˜׳¨׳•׳’׳¨׳“׳™ ג€” messenger', role: 'only retrograde neurotransmitter', icon: 'ג†©ן¸' },
  { name: 'CB1', desc: 'CB1 ג€” receptors', role: 'most abundant GPCR in brain', icon: 'נ¿' },
  { name: 'Appetite', desc: '׳×׳™׳׳‘׳•׳ ג€” munchies', role: 'stimulates feeding behavior', icon: 'נ”' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” suppression', role: 'inhibits pain signaling', icon: 'נ©¹' },
  { name: 'Plasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ג€” LTD', role: 'induces long-term depression', icon: 'נ”„' },
]

export default function BrainEndocannabinoids() {
  return (
    <BrainCard
      title="׳׳ ׳“׳•׳§׳ ׳׳‘׳™׳ ׳•׳׳™׳“׳™׳"
      subtitle="Endocannabinoids ג€” ׳׳•׳׳§׳•׳׳•׳× ׳”׳׳•׳— ׳©׳ ׳”׳§׳ ׳׳‘׳™׳¡."
      icon="נ¿"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
