import BrainCard from './BrainCard'

const NODES = [
  { name: 'dorsolateral PFC', role: '׳¢׳‘׳•׳“׳” ׳–׳™׳›׳¨׳•׳, ׳×׳›׳ ׳•׳', function: '׳׳—׳–׳™׳§ ׳׳™׳“׳¢ ׳₪׳¢׳™׳', icon: 'נ§ ' },
  { name: 'posterior parietal', role: '׳”׳×׳׳§׳“׳•׳× ׳—׳•׳©׳™׳×', function: '׳׳¡׳ ׳ ׳¨׳¢׳© ג€” ׳‘׳•׳—׳¨ target', icon: 'נ‘ן¸' },
  { name: 'anterior cingulate', role: '׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', function: 'Conflict monitoring', icon: 'ג–ן¸' },
  { name: 'prefrontal cortex', role: '׳”׳—׳׳˜׳•׳×, ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×', function: 'Top-down regulation', icon: 'נ¯' },
]

export default function BrainCentralExecutiveNetwork() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳‘׳§׳¨׳” ׳”׳׳¨׳›׳–׳™׳×"
      subtitle="CEN ג€” ׳”׳׳•׳— ׳‘׳₪׳¢׳•׳׳”"
      icon="נ¯"
      functions={NODES}
      accent="secondary"
    />
  )
}
