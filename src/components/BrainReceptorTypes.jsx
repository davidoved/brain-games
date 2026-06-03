import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Ionotropic', desc: '׳™׳•׳ ׳•׳˜׳¨׳•׳₪׳™', mechanism: '׳₪׳×׳™׳—׳× ׳×׳¢׳׳•׳× ג€” ׳׳”׳™׳¨', icon: 'ג¡' },
  { name: 'Metabotropic', desc: '׳׳˜׳‘׳•׳˜׳¨׳•׳₪׳™', mechanism: 'G-protein ג€” ׳׳™׳˜׳™', icon: 'נ”„' },
  { name: 'Ligand', desc: '׳׳™׳’׳ ׳“', definition: '׳׳•׳׳§׳•׳׳” ׳©׳׳×׳—׳‘׳¨׳×', icon: 'נ”‘' },
  { name: 'Agonist', desc: '׳׳’׳•׳ ׳™׳¡׳˜', effect: '׳׳₪׳¢׳™׳ ׳׳× ׳”׳¨׳¦׳₪׳˜׳•׳¨', icon: 'ג…' },
  { name: 'Antagonist', desc: '׳׳ ׳˜׳’׳•׳ ׳™׳¡׳˜', effect: '׳—׳•׳¡׳ ׳׳× ׳”׳¨׳¦׳₪׳˜׳•׳¨', icon: 'ג' },
]

export default function BrainReceptorTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳¨׳¦׳₪׳˜׳•׳¨׳™׳"
      subtitle="׳׳§׳׳˜׳™׳ ׳׳•׳׳§׳•׳׳¨׳™׳™׳"
      icon="נ¯"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
