import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Seizure', desc: '׳₪׳¨׳›׳•׳¡ ג€” hyperexcitability', role: 'abnormal synchronized neuronal discharge', icon: 'ג¡' },
  { name: 'Focal', desc: '׳׳•׳§׳“׳™ ג€” partial', role: 'begins in one brain hemisphere', icon: 'נ“' },
  { name: 'Generalized', desc: '׳›׳׳׳™ ג€” bilateral', role: 'involves both hemispheres simultaneously', icon: 'נ' },
  { name: 'Absence', desc: '׳”׳™׳¢׳“׳¨ ג€” petit mal', role: 'brief loss of consciousness ג€” staring', icon: 'נ˜¶' },
  { name: 'Status', desc: '׳¡׳˜׳˜׳•׳¡ ג€” epilepticus', role: 'prolonged seizure >5 min ג€” emergency', icon: 'נ¨' },
]

export default function BrainEpilepsyTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳׳₪׳™׳׳₪׳¡׳™׳”"
      subtitle="Epilepsy ג€” ׳₪׳¨׳›׳•׳¡׳™׳ ׳•׳”׳™׳₪׳¨-׳¢׳¨׳ ׳•׳×."
      icon="ג¡"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
