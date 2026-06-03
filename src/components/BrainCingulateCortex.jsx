import BrainCard from './BrainCard'

const PARTS = [
  { name: 'ACC', full: 'Anterior', role: '׳–׳™׳”׳•׳™ ׳˜׳¢׳•׳™׳•׳×, ׳›׳׳‘ ׳¨׳’׳©׳™, ׳׳•׳˜׳™׳‘׳¦׳™׳”', icon: 'ג ן¸' },
  { name: 'MCC', full: 'Mid', role: '׳‘׳§׳¨׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', icon: 'נ¯' },
  { name: 'PCC', full: 'Posterior', role: 'DMN ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳¦׳׳™, ׳ ׳™׳•׳•׳˜', icon: 'נ§­' },
  { name: 'RSC', full: 'Retrosplenial', role: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳–׳׳, ׳׳™׳₪׳” ׳׳ ׳™', icon: 'נ—÷ן¸' },
]

export default function BrainCingulateCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳¡׳™׳ ׳’׳•׳׳˜׳™"
      subtitle="׳”׳׳•׳— ׳©׳ ׳”׳׳•׳˜׳™׳‘׳¦׳™׳” ׳•׳”׳›׳׳‘"
      icon="נ¯"
      functions={PARTS}
      accent="success"
    />
  )
}
