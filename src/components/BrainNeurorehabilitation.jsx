import BrainCard from './BrainCard'

const APPROACHES = [
  { name: 'Physical', desc: 'PT ג€” motor', goal: 'strength, coordination', icon: 'נƒ' },
  { name: 'Occupational', desc: 'OT ג€” daily life', goal: 'independence', icon: 'נ½ן¸' },
  { name: 'Speech', desc: 'SLP ג€” language', goal: 'communication, swallow', icon: 'נ—£ן¸' },
  { name: 'Cognitive', desc: 'attention, memory', goal: 'compensatory strategies', icon: 'נ§ ' },
  { name: 'Psychological', desc: 'adjustment, mood', goal: 'coping, resilience', icon: 'ג₪ן¸' },
]

export default function BrainNeurorehabilitation() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳©׳™׳§׳•׳"
      subtitle="׳¦׳•׳•׳× ׳¨׳‘-׳×׳—׳•׳׳™ ג€” ׳׳˜׳¨׳” ׳׳—׳×"
      icon="נ¥"
      functions={APPROACHES}
      accent="primary"
    />
  )
}
