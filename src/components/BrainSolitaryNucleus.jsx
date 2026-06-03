import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Taste', desc: '׳˜׳¢׳ ג€” gustatory', role: 'primary taste nucleus of brainstem', icon: 'נ‘…' },
  { name: 'Visceral', desc: '׳¦׳׳™׳׳™ ג€” sensation', role: 'receives afferents from internal organs', icon: 'נ«€' },
  { name: 'Chemoreflex', desc: '׳›׳™׳׳•׳¨׳₪׳׳§׳¡ ג€” CO2/O2', role: 'detects blood chemistry changes', icon: 'נ§×' },
  { name: 'Baroreflex', desc: '׳‘׳¨׳•׳¨׳₪׳׳§׳¡ ג€” pressure', role: 'blood pressure regulation loop', icon: 'נ©¸' },
  { name: 'Vagus', desc: '׳”׳¢׳¦׳‘ ׳”׳×׳•׳¢׳” ג€” input', role: 'receives visceral info via vagus', icon: 'נ€' },
]

export default function BrainSolitaryNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳•׳“׳“"
      subtitle="Solitary Nucleus ג€” ׳׳¨׳›׳– ׳”׳˜׳¢׳ ׳•׳”׳×׳—׳•׳©׳” ׳”׳¦׳׳™׳׳™׳×."
      icon="נ‹"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
