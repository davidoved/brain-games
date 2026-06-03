import BrainCard from './BrainCard'

const ROLES = [
  { name: 'NMDA receptor', desc: '׳—׳¡׳™׳׳” ׳₪׳™׳–׳™׳•׳׳•׳’׳™׳× ג€” ׳׳׳™׳“׳”', risk: '׳׳—׳¡׳•׳¨ = ׳“׳™׳›׳׳•׳, ׳—׳¨׳“׳”', icon: 'נ”—' },
  { name: 'GABA', desc: '׳׳’׳‘׳™׳¨ ׳₪׳¢׳™׳׳•׳× GABAergic', risk: '׳׳—׳¡׳•׳¨ = ׳—׳•׳¡׳¨ ׳©׳™׳ ׳”, ׳—׳¨׳“׳”', icon: 'נ˜' },
  { name: '׳¡׳™׳ ׳₪׳˜׳™', desc: 'Vesicle fusion ג€” ׳©׳—׳¨׳•׳¨ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨', risk: '׳׳—׳¡׳•׳¨ = ׳§׳©׳‘ ׳™׳¨׳•׳“', icon: 'ג¡' },
  { name: 'neuroprotection', desc: '׳׳•׳ ׳¢ excitotoxicity', risk: '׳׳—׳¡׳•׳¨ = ׳ ׳–׳§ ׳ ׳•׳™׳¨׳•׳ ׳׳™', icon: 'נ›¡ן¸' },
  { name: '׳©׳™׳ ׳”', desc: 'melatonin synthesis ג€” ׳¨׳’׳•׳׳¦׳™׳”', risk: '׳׳—׳¡׳•׳¨ = insomnia', icon: 'נ˜´' },
]

export default function BrainMagnesiumBrain() {
  return (
    <BrainCard
      title="׳׳’׳ ׳–׳™׳•׳ ׳•׳׳•׳—"
      subtitle="׳”׳׳™׳ ׳¨׳ ׳”׳׳¨׳’׳™׳¢"
      icon="נ¿"
      functions={ROLES}
      accent="teal"
    />
  )
}
