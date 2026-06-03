import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Swallow', desc: '׳‘׳׳™׳¢׳” ג€” motor', role: 'motor control of swallowing', icon: 'נ¥₪' },
  { name: 'CN9', desc: '׳¢׳¦׳‘ ׳׳©׳•׳-׳‘׳׳™׳¢׳” ג€” IX', role: 'glossopharyngeal nerve motor nucleus', icon: 'נ‘…' },
  { name: 'CN10', desc: '׳¢׳¦׳‘ ׳×׳•׳¢׳” ג€” X', role: 'vagus nerve motor nucleus', icon: 'נ€' },
  { name: 'CN11', desc: '׳¢׳¦׳‘ ׳¢׳–׳¨ ג€” XI', role: 'accessory nerve cranial root', icon: 'נ’×' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” medulla', role: 'dorsal medulla oblongata', icon: 'נ“' },
]

export default function BrainNucleusAmbiguus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳“׳•-׳׳©׳׳¢׳™"
      subtitle="Nucleus Ambiguus ג€” ׳‘׳׳™׳¢׳” ׳•׳¢׳¦׳‘׳™ ׳’׳•׳׳’׳•׳׳×."
      icon="נ¥₪"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
