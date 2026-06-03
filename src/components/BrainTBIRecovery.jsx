import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Acute', desc: '0-7 days', focus: 'stabilization, prevent 2ֲ° injury', icon: 'נ¨' },
  { name: 'Subacute', desc: '1-6 months', focus: 'intensive rehab', icon: 'נ¥' },
  { name: 'Chronic', desc: '>6 months', focus: 'compensation, adaptation', icon: 'נ“…' },
  { name: 'Concussion', desc: 'mild TBI', recovery: 'days-weeks', icon: 'נ’¥' },
  { name: 'PCS', desc: 'post-concussion syndrome', duration: '>3 months', icon: 'ג ן¸' },
]

export default function BrainTBIRecovery() {
  return (
    <BrainCard
      title="׳”׳×׳׳•׳©׳©׳•׳× ׳-TBI"
      subtitle="׳₪׳¦׳™׳¢׳× ׳¨׳׳© ג€” ׳׳¡׳׳•׳ ׳”׳”׳—׳׳׳”"
      icon="נ§ "
      functions={STAGES}
      accent="secondary"
    />
  )
}
