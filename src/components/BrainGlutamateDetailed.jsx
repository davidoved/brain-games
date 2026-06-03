import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Receptors', desc: 'ionotropic + metabotropic', types: 'AMPA, NMDA, mGluR', icon: 'ג¡' },
  { name: 'NMDA', desc: 'coincidence detector', requirement: 'Mg2+ block, depolarization', icon: 'נ”’' },
  { name: 'AMPA', desc: 'fast excitation', mechanism: 'Na+ influx', icon: 'ג¡ן¸' },
  { name: 'Plasticity', desc: 'LTP + LTD', trigger: 'Ca2+ through NMDA', icon: 'נ“ˆ' },
  { name: 'Excitotoxicity', desc: 'too much glutamate', result: 'Ca2+ overload, cell death', icon: 'ג ן¸' },
]

export default function BrainGlutamateDetailed() {
  return (
    <BrainCard
      title="׳’׳׳•׳˜׳׳˜ ג€” ׳‘׳₪׳™׳¨׳•׳˜"
      subtitle="׳”׳ ׳™׳•׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳”׳׳¨׳›׳–׳™ ג€” 80% ׳׳›׳׳"
      icon="ג¡"
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
