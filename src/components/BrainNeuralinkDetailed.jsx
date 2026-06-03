import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Threads', desc: 'polymer electrodes ג€” 3-4 ־¼m', count: '1,024+ per chip', icon: 'נ”¬' },
  { name: 'Robot', desc: 'automated insertion', speed: '6 threads/minute', icon: 'נ₪–' },
  { name: 'Bandwidth', desc: 'data rate', goal: '10,000 channels', icon: 'ג¡' },
  { name: 'Pig', desc: 'Gertrude ג€” 2020', result: 'live neural activity', icon: 'נ·' },
  { name: 'Human', desc: 'first implant ג€” 2024', condition: 'paralysis ג€” movement', icon: 'נ‘₪' },
]

export default function BrainNeuralinkDetailed() {
  return (
    <BrainCard
      title="Neuralink ג€” ׳₪׳™׳¨׳•׳˜"
      subtitle="׳¦׳³׳™׳₪ ׳‘׳׳•׳— ג€” ׳¨׳•׳—׳‘ ׳₪׳¡ ׳¢׳¦׳•׳"
      icon="נ”—"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
