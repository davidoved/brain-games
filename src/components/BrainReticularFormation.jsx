import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Arousal', desc: '׳¢׳¨׳ ׳•׳× ג€” wakefulness', role: 'ascending RAS ג€” thalamus/cortex', icon: 'ג°' },
  { name: 'Sleep', desc: '׳©׳™׳ ׳” ג€” switch', role: 'VLPO ג€” flip-flop model', icon: 'נ™' },
  { name: 'Pain Gate', desc: '׳©׳¢׳¨ ׳›׳׳‘ ג€” modulation', role: 'descending control ג€” PAG', icon: 'נ›¡ן¸' },
  { name: 'Posture', desc: '׳×׳ ׳•׳—׳” ג€” muscle tone', role: 'vestibular + motor nuclei', icon: 'נ§' },
  { name: 'Autonomic', desc: '׳׳•׳˜׳•׳ ׳•׳׳™ ג€” visceral', role: 'cardiac + respiratory centers', icon: 'נ«€' },
]

export default function BrainReticularFormation() {
  return (
    <BrainCard
      title="׳×׳¦׳•׳¨׳× ׳”׳¨׳©׳×"
      subtitle="׳”׳¨׳©׳× ׳”׳›׳™׳׳™׳× ג€” ׳¢׳¨׳ ׳•׳×, ׳©׳™׳ ׳”, ׳”׳™׳©׳¨׳“׳•׳×."
      icon="נ•¸ן¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
