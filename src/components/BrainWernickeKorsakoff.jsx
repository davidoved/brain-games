import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Thiamine', desc: '׳×׳™׳׳׳™׳ ג€” B1', role: 'vitamin B1 (thiamine) deficiency', icon: 'נ' },
  { name: 'Wernicke', desc: '׳•׳¨׳ ׳™׳§׳” ג€” acute', role: 'acute triad: ataxia, ophthalmoplegia, confusion', icon: 'ג¡' },
  { name: 'Korsakoff', desc: '׳§׳•׳¨׳¡׳§׳•׳£ ג€” chronic', role: 'chronic amnesia with confabulation', icon: 'נ”„' },
  { name: 'Mammillary', desc: '׳₪׳˜׳׳•׳× ג€” bodies', role: 'mammillary body atrophy on MRI', icon: 'ג«' },
  { name: 'Alcohol', desc: '׳׳׳›׳•׳”׳•׳ ג€” common', role: 'most common in chronic alcoholism', icon: 'נ·' },
]

export default function BrainWernickeKorsakoff() {
  return (
    <BrainCard
      title="׳•׳¨׳ ׳™׳§׳”-׳§׳•׳¨׳¡׳§׳•׳£"
      subtitle="Wernicke-Korsakoff ג€” ׳—׳¡׳¨ ׳×׳™׳׳׳™׳ B1."
      icon="נ"
      functions={FUNCTIONS}
      accent="warning"
    />
  )
}
