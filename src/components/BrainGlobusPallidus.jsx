import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Output', desc: '׳™׳¦׳™׳׳” ג€” BG gateway', role: 'internal segment ג†’ thalamus', icon: 'נ×' },
  { name: 'Inhibit', desc: '׳”׳₪׳—׳×׳” ג€” brake signal', role: 'GABA tonic ג€” suppress movement', icon: 'נ›‘' },
  { name: 'GPi', desc: 'GPi ג€” motor', role: 'lesion ג†’ ballism ג€” wild movements', icon: 'ג¡' },
  { name: 'GPe', desc: 'GPe ג€” indirect', role: 'regulates subthalamic nucleus', icon: 'נ”§' },
  { name: 'DBS Target', desc: 'DBS ג€” ׳׳˜׳¨׳”', role: 'GPi DBS ג†’ Parkinson relief', icon: 'נ’¡' },
]

export default function BrainGlobusPallidus() {
  return (
    <BrainCard
      title="׳”׳’׳׳•׳‘׳•׳¡ ׳”׳₪׳׳™׳“׳•׳¡"
      subtitle="׳©׳¢׳¨ ׳”׳™׳¦׳™׳׳” ׳©׳ ׳”׳‘׳–׳ ׳’׳ ׳’׳׳™׳”."
      icon="נ›¡ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
