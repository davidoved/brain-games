import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'I Olfactory', desc: '׳¨׳™׳— ג€” ׳—׳•׳© ׳”׳¨׳™׳—', role: 'only CN without thalamic relay', icon: 'נ‘ƒ' },
  { name: 'II Optic', desc: '׳¨׳׳™׳™׳” ג€” ׳¢׳¦׳‘ ׳”׳¨׳׳™׳™׳”', role: 'retina ג†’ LGN ג†’ cortex', icon: 'נ‘ן¸' },
  { name: 'V Trigeminal', desc: '׳×׳׳×-׳’׳•׳©׳™ ג€” ׳₪׳ ׳™׳, ׳׳¡׳×', role: 'sensation + chewing muscles', icon: 'נ¦·' },
  { name: 'VII Facial', desc: '׳₪׳ ׳™׳ ג€” ׳”׳‘׳¢׳•׳×', role: 'smile, frown, taste anterior', icon: 'נ˜' },
  { name: 'X Vagus', desc: '׳ ׳•׳“׳“ ג€” parasympathetic', role: 'heart, gut, inflammation', icon: 'ג₪ן¸' },
]

export default function BrainCranialNerves() {
  return (
    <BrainCard
      title="׳¢׳¦׳‘׳™ ׳”׳’׳•׳׳’׳•׳׳×"
      subtitle="12 ׳–׳•׳’׳•׳× ג€” ׳׳”׳׳•׳— ׳™׳©׳™׳¨׳•׳× ׳׳¨׳׳© ׳•׳’׳•׳£."
      icon="נ§¬"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
