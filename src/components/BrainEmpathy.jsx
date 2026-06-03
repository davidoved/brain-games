import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Cognitive', desc: '׳׳׳₪׳×׳™׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', mechanism: 'Perspective-taking', icon: 'נ§ ' },
  { name: 'Affective', desc: '׳׳׳₪׳×׳™׳” ׳¨׳’׳©׳™׳×', mechanism: 'Emotional contagion', icon: 'ג₪ן¸' },
  { name: 'Mirror', desc: 'Mirror Neurons', discovery: 'Rizzolatti 1996', icon: 'נ×' },
  { name: 'Insula', desc: '׳׳™׳ ׳¡׳•׳׳” + ACC', role: '׳—׳™׳©׳” ׳¨׳’׳©׳™׳×', icon: 'נ¯' },
  { name: 'Psychopathy', desc: '׳₪׳¡׳™׳›׳•׳₪׳×׳™׳”', finding: '׳׳׳₪׳×׳™׳” ׳¨׳’׳©׳™׳× ׳׳§׳•׳™׳”', icon: 'ג ן¸' },
]

export default function BrainEmpathy() {
  return (
    <BrainCard
      title="׳׳׳₪׳×׳™׳”"
      subtitle="׳׳”׳¨׳’׳™׳© ׳׳” ׳׳—׳¨׳™׳ ׳׳¨׳’׳™׳©׳™׳"
      icon="ג₪ן¸"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
