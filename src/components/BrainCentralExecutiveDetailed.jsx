import BrainCard from './BrainCard'

const NODES = [
  { name: 'dlPFC', desc: 'dorsolateral ג€” working memory', role: 'manipulation, updating', icon: 'נ§ ' },
  { name: 'PPC', desc: 'posterior parietal ג€” attention', role: 'orienting, shifting', icon: 'נ‘ן¸' },
  { name: 'ACC', desc: 'conflict monitoring', role: 'detect interference', icon: 'ג¡' },
  { name: 'Basal Ganglia', desc: 'action selection', role: 'inhibit alternatives', icon: 'נ¯' },
  { name: 'Cerebellum', desc: 'timing, prediction', role: 'internal models', icon: 'ג±ן¸' },
]

export default function BrainCentralExecutiveDetailed() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳׳ ׳”׳ ׳”׳׳¨׳›׳–׳™"
      subtitle="CEN ג€” ׳§׳©׳‘ ׳׳›׳•׳•׳ ׳•׳¢׳‘׳•׳“׳”"
      icon="נ›ן¸"
      functions={NODES}
      accent="warning"
    />
  )
}
