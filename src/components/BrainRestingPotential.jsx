import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Resting', desc: '׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳׳ ׳•׳—׳”', value: '-70mV', icon: 'נ”‹' },
  { name: 'K+Leak', desc: '׳–׳׳™׳’׳× K+', mechanism: 'K+ channels ׳₪׳×׳•׳—׳™׳', icon: 'נ’§' },
  { name: 'NaK', desc: '׳׳©׳׳‘׳× Na+/K+', ratio: '3 Na+ ׳”׳—׳•׳¦׳”, 2 K+ ׳₪׳ ׳™׳׳”', icon: 'נ”„' },
  { name: 'Gradient', desc: '׳”׳₪׳¨׳© ׳¨׳™׳›׳•׳–׳™׳', role: 'electrochemical gradient', icon: 'נ“' },
  { name: 'Goldman', desc: '׳׳©׳•׳•׳׳× Goldman', use: '׳—׳™׳©׳•׳‘ Vm', icon: 'נ“' },
]

export default function BrainRestingPotential() {
  return (
    <BrainCard
      title="׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳׳ ׳•׳—׳”"
      subtitle="׳”׳׳¦׳‘ ׳”׳׳•׳—׳™ ׳‘׳©׳§׳˜"
      icon="נ”‹"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
