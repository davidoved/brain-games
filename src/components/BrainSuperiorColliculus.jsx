import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Visual Reflex', desc: '׳¨׳₪׳׳§׳¡׳™׳ ג€” eye saccades', role: 'orient to sudden visual events', icon: 'נ‘ן¸' },
  { name: 'Multisensory', desc: '׳©׳™׳׳•׳‘ ׳—׳•׳©׳™׳ ג€” audio+visual', role: 'spatial map ג€” where is it?', icon: 'נ”' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” salience orienting', role: 'bottom-up attention capture', icon: 'ג¡' },
  { name: 'Threat', desc: '׳׳™׳•׳ ג€” looming', role: ' defensive reflex ג€” duck!', icon: 'נ¦…' },
  { name: 'Head Move', desc: '׳×׳ ׳•׳¢׳× ׳¨׳׳© ג€” coordinate', role: 'eye + head + ear alignment', icon: 'נ”„' },
]

export default function BrainSuperiorColliculus() {
  return (
    <BrainCard
      title="׳”׳’׳‘׳¢׳•׳ ׳”׳¢׳׳™׳•׳"
      subtitle="׳׳¨׳›׳– ׳¨׳₪׳׳§׳¡׳™׳ ׳—׳–׳•׳×׳™׳™׳ ׳•׳›׳™׳•׳•׳ ׳§׳©׳‘."
      icon="נ”ן¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
