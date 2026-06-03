import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'SCN', desc: 'Suprachiasmatic Nucleus', location: '׳”׳™׳₪׳•׳×׳׳׳•׳¡', icon: 'ג°' },
  { name: 'Clock', desc: '׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳׳¨׳›׳–׳™', period: '~24 ׳©׳¢׳•׳×', icon: 'נ•' },
  { name: 'Light', desc: '׳׳•׳¨ ׳׳¡׳ ׳›׳¨׳', pathway: '׳¨׳©׳×׳™׳× ג†’ SCN', icon: 'ג˜€ן¸' },
  { name: 'Melatonin', desc: '׳׳׳˜׳•׳ ׳™׳', source: 'SCN ג†’ pineal gland', icon: 'נ™' },
  { name: 'JetLag', desc: 'Jet lag', cause: 'SCN ׳׳ ׳׳¡׳•׳ ׳›׳¨׳', icon: 'גˆן¸' },
]

export default function BrainSuprachiasmatic() {
  return (
    <BrainCard
      title="SCN ג€” ׳’׳¨׳¢׳™׳ ׳׳¢׳ ׳”׳—׳™׳”"
      subtitle="׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳”׳’׳•׳£"
      icon="ג°"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
