import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Aversion', desc: '׳“׳—׳™׳™׳” ג€” ׳©׳׳™׳׳™', role: 'expected reward omission ג€” disappointment', icon: 'נ‘' },
  { name: 'Anti-reward', desc: '׳׳•׳ ׳×׳’׳׳•׳ ג€” VTA', role: 'inhibits DA ג€” stop signal', icon: 'נ›‘' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” ׳₪׳™׳–׳™ ׳•׳¨׳’׳©׳™', role: 'links pain to motivation', icon: 'נ’¢' },
  { name: 'Nicotine', desc: '׳¢׳™׳©׳•׳ ג€” addiction target', role: 'habenula drives withdrawal', icon: 'נ¬' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ג€” deep brain stim', role: 'lateral habenula ג€” overactive', icon: 'ג¬‡ן¸' },
]

export default function BrainHabenula() {
  return (
    <BrainCard
      title="׳”׳”׳‘׳ ׳•׳׳”"
      subtitle="׳”׳׳×׳’ ׳©׳׳™׳׳™ ׳©׳ ׳×׳’׳׳•׳."
      icon="נן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
