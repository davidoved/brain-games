import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Synaptic Scaling', desc: 'up or down all', trigger: 'chronic inactivity', icon: 'ג–ן¸' },
  { name: 'Intrinsic', desc: 'excitability', trigger: 'firing rate change', icon: 'ג¡' },
  { name: 'Heterosynaptic', desc: 'non-active synapses', trigger: 'LTP at neighbors', icon: 'נ”—' },
  { name: 'Metaplasticity', desc: 'threshold sliding', result: 'BCM rule', icon: 'נ“' },
  { name: 'Compensation', desc: 'global stability', result: 'network stability', icon: 'נ ' },
]

export default function BrainHomeostaticPlasticity() {
  return (
    <BrainCard
      title="׳₪׳׳¡׳˜׳™׳•׳× ׳”׳•׳׳׳•׳¡׳˜׳˜׳™׳×"
      subtitle="׳׳©׳׳•׳¨ ׳¢׳ ׳™׳¦׳™׳‘׳•׳× ג€” ׳’׳ ׳›׳©׳׳•׳׳“׳™׳"
      icon="נ "
      functions={MECHANISMS}
      accent="accent"
    />
  )
}
