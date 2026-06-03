import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Mania', desc: '׳׳׳ ׳™׳” ג€” elevated', role: 'extreme mood elevation & energy', icon: 'ג˜€ן¸' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ג€” episodes', role: 'severe depressive episodes alternate', icon: 'נ§ן¸' },
  { name: 'Prefrontal', desc: '׳§׳“׳-׳׳¦׳—׳™ ג€” hypoactivity', role: 'decreased ventral prefrontal activity', icon: 'נ§ ' },
  { name: 'Amygdala', desc: '׳׳׳™׳’׳“׳׳” ג€” hyperactive', role: 'overactive emotional processing', icon: 'נ’—' },
  { name: 'Lithium', desc: '׳׳™׳×׳™׳•׳ ג€” mood', role: 'stabilizes mood via GSK-3־² inhibition', icon: 'ג—ן¸' },
]

export default function BrainBipolar() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳” ׳“׳•-׳§׳•׳˜׳‘׳™׳×"
      subtitle="Bipolar Disorder ג€” ׳×׳ ׳•׳“׳•׳× ׳§׳™׳¦׳•׳ ׳™׳•׳× ׳‘׳׳¦׳‘ ׳”׳¨׳•׳—."
      icon="ג˜€ן¸נ§ן¸"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
