import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Language', desc: '׳©׳₪׳” ג€” semantic', role: 'semantic processing & reading', icon: 'נ’¬' },
  { name: 'Numbers', desc: '׳׳¡׳₪׳¨׳™׳ ג€” calculation', role: 'numerical cognition & arithmetic', icon: 'נ”¢' },
  { name: 'Grapheme', desc: '׳’׳¨׳₪׳׳” ג€” color', role: 'synesthesia: letter-color associations', icon: 'נˆ' },
  { name: 'Seizure', desc: '׳₪׳¨׳›׳•׳¡׳™׳ ג€” aura', role: ' Geschwind syndrome: hypergraphia', icon: 'ג¡' },
  { name: 'OutOfBody', desc: '׳׳—׳•׳¥ ׳׳’׳•׳£ ג€” OBE', role: 'lesion ג†’ out-of-body experiences', icon: 'נ‘»' },
]

export default function BrainAngularGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳–׳•׳•׳™׳×׳™"
      subtitle="Angular Gyrus ג€” ׳©׳₪׳”, ׳׳¡׳₪׳¨׳™׳ ׳•׳×׳₪׳™׳¡׳”."
      icon="נ“"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
