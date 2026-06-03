import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Output', desc: '׳₪׳׳˜ ג€” hippocampus', role: 'white matter output tract of hippocampus', icon: 'נ×' },
  { name: 'Fornix', desc: '׳₪׳•׳¨׳ ׳™׳§׳¡ ג€” becomes', role: 'fimbria merges to form fornix', icon: 'נ”—' },
  { name: 'Septum', desc: '׳׳—׳™׳¦׳” ג€” projection', role: 'projects to septal nuclei', icon: 'נ›¡ן¸' },
  { name: 'Hypothalamus', desc: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” link', role: 'connects hippocampus to hypothalamus', icon: 'נ”€' },
  { name: 'Commissure', desc: '׳§׳•׳׳™׳¡׳•׳¨׳” ג€” hippocampal', role: 'contains hippocampal commissure fibers', icon: 'ג–ן¸' },
]

export default function BrainFimbria() {
  return (
    <BrainCard
      title="׳”׳₪׳™׳׳‘׳¨׳™׳”"
      subtitle="Fimbria ג€” ׳”׳™׳¦׳™׳׳” ׳”׳׳‘׳ ׳” ׳©׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡."
      icon="נ“"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
