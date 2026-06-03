import BrainCard from './BrainCard'

const HUBS = [
  { name: 'medial prefrontal', role: '׳¢׳¦׳׳™ ג€” ׳׳—׳©׳‘׳•׳× ׳¢׳ ׳¢׳¦׳׳™', active: '׳׳ ׳•׳—׳”', icon: 'נ§ ' },
  { name: 'posterior cingulate', role: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ג€” ׳׳¨׳—׳‘ ׳•׳–׳׳', active: '׳׳ ׳•׳—׳”', icon: 'נ”„' },
  { name: 'angular gyrus', role: '׳©׳₪׳”, ׳–׳™׳›׳¨׳•׳, ׳׳¨׳—׳‘', active: '׳׳ ׳•׳—׳”', icon: 'נ“–' },
  { name: 'hippocampus', role: '׳–׳™׳›׳¨׳•׳, ׳“׳׳™׳•׳', active: '׳׳ ׳•׳—׳”', icon: 'נ—÷ן¸' },
  { name: '׳׳•׳©׳‘׳× ׳‘׳§׳©׳‘', role: 'DMV ׳›׳‘׳” ׳›׳©׳׳•׳₪׳¢׳׳™׳', active: '׳׳©׳™׳׳”', icon: 'ג' },
]

export default function BrainDefaultModeNetwork() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳"
      subtitle="DMN ג€” ׳”׳׳•׳— ׳‘׳׳ ׳•׳—׳”"
      icon="נ"
      functions={HUBS}
      accent="secondary"
    />
  )
}
