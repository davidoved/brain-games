import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Feedforward', desc: 'V1 ג†’ V2 ג†’ V4 ג†’ IT', conscious: 'no ג€” not enough', icon: 'ג¡ן¸' },
  { name: 'Recurrent', desc: 'feedback loops ג€” V1 ג†” V2', conscious: 'yes ג€” local recurrence', icon: 'נ”„' },
  { name: 'Global', desc: 'frontal-parietal binding', conscious: 'yes ג€” widespread', icon: 'נ' },
  { name: 'Masking', desc: 'interrupts recurrence', result: 'unconscious perception', icon: 'נ­' },
  { name: 'TMS', desc: 'disrupts early V1 ג€” blindsight', result: 'no recurrent = no conscious', icon: 'ג¡' },
]

export default function BrainRecurrentProcessing() {
  return (
    <BrainCard
      title="Recurrent Processing"
      subtitle="׳×׳•׳“׳¢׳” = ׳׳•׳׳׳•׳× ׳׳©׳•׳‘"
      icon="נ”"
      functions={CONCEPTS}
      accent="primary"
    />
  )
}
