import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Consumption', desc: '20% ׳©׳ ׳׳ ׳¨׳’׳™׳™׳× ׳”׳’׳•׳£', percent: '2% ׳׳׳©׳§׳, 20% ׳׳ ׳¨׳’׳™׳”', icon: 'ג¡' },
  { name: 'Ketones', desc: 'alternative fuel ג€” starvation', source: 'liver ג€” fat breakdown', benefit: 'neuroprotection', icon: 'נ”¥' },
  { name: 'Hypoglycemia', desc: '<70 mg/dL ג€” ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳ ׳₪׳’׳¢׳×', symptoms: 'confusion, seizures', risk: 'diabetics', icon: 'ג ן¸' },
  { name: 'Insulin', desc: 'brain insulin ג€” signaling', role: 'cognition, metabolism', risk: 'insulin resistance = Alzheimer', icon: 'נ’‰' },
  { name: 'Exercise', desc: 'glucose uptake ג†‘', mechanism: 'GLUT4 ג€” muscle', benefit: 'brain fuel stable', icon: 'נƒ' },
]

export default function BrainGlucoseBrain() {
  return (
    <BrainCard
      title="׳’׳׳•׳§׳•׳– ׳•׳׳•׳—"
      subtitle="׳“׳׳§ ׳”׳׳•׳— ג€” ׳׳ ׳¨׳’׳™׳” ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”"
      icon="נ¯"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
