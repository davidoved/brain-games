import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Protocol', desc: 'iPSC ג†’ neural fate', result: 'mini-brain in dish', icon: 'נ§«' },
  { name: 'Structure', desc: 'layers, progenitors', similarity: 'cortex-like zones', icon: 'נ§ ' },
  { name: 'Activity', desc: 'spontaneous spikes', detection: 'MEA electrodes', icon: 'ג¡' },
  { name: 'Disease', desc: 'patient-derived', use: 'model autism, Zika', icon: 'נ”¬' },
  { name: 'Ethics', desc: 'consciousness concern', limit: 'no pain, no input', icon: 'ג–ן¸' },
]

export default function BrainOrganoids() {
  return (
    <BrainCard
      title="׳׳•׳¨׳’׳ ׳•׳׳™׳“׳™׳ ׳׳•׳—׳™׳™׳"
      subtitle="׳׳•׳— ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳”"
      icon="נ§«"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
