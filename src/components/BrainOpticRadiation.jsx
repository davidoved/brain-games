import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Vision', desc: '׳¨׳׳™׳™׳” ג€” pathway', role: 'geniculocalcarine tract ג†’ V1', icon: 'נ‘ן¸' },
  { name: 'Meyer', desc: '׳׳™׳™׳¨ ג€” loop', role: 'anterior bundle loops into temporal lobe', icon: 'נ”„' },
  { name: 'Upper', desc: '׳¢׳׳™׳•׳ ג€” superior', role: 'superior bundle through parietal lobe', icon: 'ג¬†ן¸' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” quadrant', role: 'Meyer loop lesion ג†’ upper quadrant defect', icon: 'ג ן¸' },
  { name: 'Myelination', desc: '׳׳™׳׳׳™׳ ג€” late', role: 'one of last tracts to myelinate', icon: 'נ§ˆ' },
]

export default function BrainOpticRadiation() {
  return (
    <BrainCard
      title="׳”׳§׳¨׳ ׳™׳™׳ ׳”׳¨׳׳™׳™׳×׳™׳•׳×"
      subtitle="Optic Radiation ג€” LGN ג†’ ׳§׳׳™׳₪׳” ׳¨׳™׳׳×׳™׳×."
      icon="נ“¡"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
