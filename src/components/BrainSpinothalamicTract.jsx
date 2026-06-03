import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Pain', desc: '׳›׳׳‘ ג€” sensation', role: 'carries pain & temperature signals', icon: 'נ©¹' },
  { name: 'Temp', desc: '׳˜׳׳₪׳¨׳˜׳•׳¨׳” ג€” sensing', role: 'warmth and cold sensation', icon: 'נ¡ן¸' },
  { name: 'Cross', desc: '׳—׳¦׳™׳™׳” ג€” immediate', role: 'crosses within spinal cord segment', icon: 'ג‚ן¸' },
  { name: 'Thalamus', desc: '׳×׳׳׳•׳¡ ג€” relay', role: 'synapses in thalamus before cortex', icon: 'נ”€' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” contralateral', role: 'loss of pain/temp on opposite side', icon: 'ג ן¸' },
]

export default function BrainSpinothalamicTract() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳¡׳₪׳™׳ ׳•-׳×׳׳׳™"
      subtitle="Spinothalamic Tract ג€” ׳›׳׳‘ ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳”."
      icon="נ¡ן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
