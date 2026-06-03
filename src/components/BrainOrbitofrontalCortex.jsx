import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Decision', desc: '׳”׳—׳׳˜׳” ג€” value', role: 'assigns value to rewards & punishments', icon: 'ג–ן¸' },
  { name: 'Emotion', desc: '׳¨׳’׳© ג€” regulation', role: 'regulates emotional responses', icon: 'נ’—' },
  { name: 'Odor', desc: '׳¨׳™׳— ג€” processing', role: 'primary olfactory cortex', icon: 'נ‘ƒ' },
  { name: 'Social', desc: '׳—׳‘׳¨׳×׳™ ג€” behavior', role: 'social behavior & moral judgment', icon: 'נ‘¥' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” disinhibition', role: 'Phineas Gage ג€” personality change', icon: 'ג ן¸' },
]

export default function BrainOrbitofrontalCortex() {
  return (
    <BrainCard
      title="׳”׳§׳׳™׳₪׳” ׳”׳׳¡׳™׳׳™׳×-׳¢׳™׳ ׳™׳×"
      subtitle="Orbitofrontal Cortex ג€” ׳”׳—׳׳˜׳•׳× ׳¢׳¨׳ ׳•׳¨׳’׳©."
      icon="ג–ן¸"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
