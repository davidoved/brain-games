import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Receptors', desc: 'GABA-A, GABA-B', GABA_A: 'ionotropic ג€” Cl-', icon: 'נ›‘' },
  { name: 'Inhibition', desc: 'hyperpolarization', mechanism: 'Cl- influx', icon: 'ג¬‡ן¸' },
  { name: 'Shunting', desc: 'membrane conductance', result: 'silent input', icon: 'נ”‡' },
  { name: 'Interneurons', desc: 'PV+, SST+, VIP+', function: 'diverse inhibition', icon: 'נ§ ' },
  { name: 'Balance', desc: 'E/I ratio', disorder: 'epilepsy, autism', icon: 'ג–ן¸' },
]

export default function BrainGABADetailed() {
  return (
    <BrainCard
      title="GABA ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳‘׳׳™׳׳” ג€” ׳”׳©׳§׳˜ ׳©׳ ׳”׳׳•׳—"
      icon="נ›‘"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
