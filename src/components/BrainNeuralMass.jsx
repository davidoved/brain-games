import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Mass', desc: '׳׳¡׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×', approach: '׳׳•׳›׳׳•׳¡׳™׳™׳” ג€” ׳׳ ׳¡׳™׳ ׳’׳•׳׳¨׳™', icon: 'נ§ ' },
  { name: 'WilsonCowan', desc: 'Wilson-Cowan 1972', model: 'excitatory + inhibitory', icon: 'נ“' },
  { name: 'JansenRit', desc: 'Jansen-Rit 1995', use: 'EEG/MEG simulation', icon: 'נ“ˆ' },
  { name: 'Bifurcation', desc: '׳‘׳™׳₪׳•׳¨׳§׳¦׳™׳”', meaning: '׳©׳™׳ ׳•׳™ ׳“׳™׳ ׳׳™ ג€” alpha ג†” seizure', icon: 'נ”„' },
  { name: 'Virtual', desc: '׳׳•׳— ׳•׳™׳¨׳˜׳•׳׳׳™', tool: 'TVB ג€” The Virtual Brain', icon: 'נ’»' },
]

export default function BrainNeuralMass() {
  return (
    <BrainCard
      title="׳׳¡׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳×"
      subtitle="׳׳•׳“׳׳™׳ ׳©׳ ׳׳•׳›׳׳•׳¡׳™׳•׳×"
      icon="נ§ "
      functions={ASPECTS}
      accent="secondary"
    />
  )
}
